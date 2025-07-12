import EventEmitter from '../utils/EventEmitter';
import APIService from '../api/stripeCall';
import { Stripe } from '@stripe/stripe-js';
import PaymentMethodsEnum from '../consts/PaymentMethodsEnum';

export enum PaymentIntentStatus {
  succeeded = 'succeeded',
  processing = 'processing',
  canceled = 'canceled',
  requires_payment_method = 'requires_payment_method',
}

const paymentIntentTerminalState = ({ status, last_payment_error }) => {
  const endStates = [
    PaymentIntentStatus.succeeded,
    PaymentIntentStatus.processing,
    PaymentIntentStatus.canceled,
  ];
  return (
    endStates.includes(status) ||
    (status === PaymentIntentStatus.requires_payment_method &&
      !!last_payment_error)
  );
};

export enum PaymentIntentWorkerEvents {
  START = 'start',
  SUCCESS = 'success',
  REDIRECTING = 'redirecting',
  GET_QR_CODE = 'get_qr_code',
  ERROR = 'error',
}

class PaymentIntentWorker extends EventEmitter {
  apiService: APIService;
  stripe: Stripe;
  timerSetting: any;

  constructor(api: APIService, stripe: Stripe) {
    super();
    this.apiService = api;
    this.stripe = stripe;
    this.timerSetting = {
      timeout: 30 * 60 * 1000,
      interval: 500,
      startTime: null,
    };
  }

  start = async (paymentIntent, element?: any) => {
    this.emit(PaymentIntentWorkerEvents.START, null);
    const {
      paymentMethodTypes: types,
      email,
      name,
      phone,
      redirectUrl = window.location.href,
    } = paymentIntent;

    const billing_details = {
      name,
      email,
    } as any;
    if (phone) {
      billing_details.phone = phone;
    }
    try {
      (window as any).wp_stripe_express?.emit(
        'before-payment-intent-created',
        paymentIntent
      );
      const { id, clientSecret } = await this.apiService.createPaymentIntent(
        paymentIntent
      );

      let confirmData = null;
      let confirmFn = null;
      switch (types[0]) {
        case PaymentMethodsEnum.IDEAL:
          confirmData = {
            payment_method: {
              ideal: element,
              billing_details,
            },
            return_url: `${redirectUrl}?payment_intent=${id}`,
          };
          confirmFn = this.stripe.confirmIdealPayment;
          break;
        case PaymentMethodsEnum.ALIPAY:
          confirmData = {
            payment_method: {
              billing_details,
            },
            return_url: `${redirectUrl}?payment_intent=${id}`,
          };
          confirmFn = this.stripe.confirmAlipayPayment;
          break;
        case PaymentMethodsEnum.CARD:
          confirmData = {
            payment_method: {
              card: element,
              billing_details,
            },
          };
          confirmFn = this.stripe.confirmCardPayment;
          break;
        case PaymentMethodsEnum.WECHATPAY:
          confirmData = {
            payment_method: {
              billing_details,
            },
            payment_method_options: {
              wechat_pay: {
                client: 'web',
              },
            },
          };
          confirmFn = this.stripe.confirmWechatPayPayment;
          break;
      }
      const { error: err, paymentIntent: pi } = await confirmFn.call(
        this.stripe,
        clientSecret,
        confirmData
      );
      if (err) {
        this.emit(PaymentIntentWorkerEvents.ERROR, { msg: err.message });
        return;
      }
      if (pi.status === PaymentIntentStatus.succeeded) {
        this.emit(PaymentIntentWorkerEvents.SUCCESS, paymentIntent);
        return;
      }
      this.checkStatus(id);
    } catch (err) {
      this.emit(PaymentIntentWorkerEvents.ERROR, { msg: err });
    }
  };

  checkStatus = async (paymentIntentId: string) => {
    const { startTime, timeout, interval } = this.timerSetting;
    this.timerSetting.startTime = startTime ? startTime : Date.now();

    let paymentIntent = null;
    try {
      const {
        paymentIntent: pi,
      } = await this.apiService.getPaymentIntentStatus(paymentIntentId);
      paymentIntent = pi;
    } catch (e) {
      // may connection error, try again
      setTimeout(this.checkStatus, interval, paymentIntentId);
    }
    const isTerminalState = paymentIntentTerminalState(paymentIntent);
    if (
      !isTerminalState &&
      Date.now() < this.timerSetting.startTime + timeout
    ) {
      // Not done yet. Let's wait and check again.
      setTimeout(this.checkStatus, interval, paymentIntentId);
    } else if (
      paymentIntent.status === PaymentIntentStatus.succeeded ||
      paymentIntent.status === PaymentIntentStatus.processing
    ) {
      this.emit(PaymentIntentWorkerEvents.SUCCESS, paymentIntent);
    } else if (paymentIntent.status === PaymentIntentStatus.canceled) {
      this.emit(PaymentIntentWorkerEvents.ERROR, {
        msg: paymentIntent.last_payment_error || 'Payment canceled',
        code: 'CANCEL',
      });
    } else if (
      paymentIntent.status === PaymentIntentStatus.requires_payment_method
    ) {
      this.emit(PaymentIntentWorkerEvents.ERROR, {
        msg: paymentIntent.last_payment_error || 'Payment failed',
        code: 'FAILED',
      });
    } else {
      // Status has not changed yet. Let's time out.
      console.warn(new Error('Polling timed out.')); // eslint-disable-line
      this.emit(PaymentIntentWorkerEvents.ERROR, { msg: 'Timeout' });
    }
  };
}

export default PaymentIntentWorker;
