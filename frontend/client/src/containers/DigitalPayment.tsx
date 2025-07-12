import React, { useState } from 'react';
import classnames from 'classnames';
import InjectStripe, { InjectedStripeProps } from './injectStripe';
import ContactSection from '../components/ContactSection';
import PaymentMethodsEnum from '../consts/PaymentMethodsEnum';
import Alert from '../components/Alert';
import SubmitButton, { PaymentStatus } from '../components/SubmitButton';
import Modal from '../components/Modal/Modal';
import { formatPrice } from '../utils/Currency';
import WeChatField from '../components/PaymentFields/Wechat';
import AlipayField from '../components/PaymentFields/Alipay';
import PaymentIntentWorker, {
  PaymentIntentWorkerEvents,
} from '../stripe/PaymentIntentWorker';
import Icon from '../components/Icon';
import useLocale from '../i18n/useLocale';
import PaymentResult, {
  isPaymentCallback,
  SuccessMessage,
} from '../components/PaymentResult';
import isEmpty from 'lodash/isEmpty';
import { validFormError } from '../utils/Validation';
import '../components/DigitalPayment.scss';
import './DigitalButton.scss';

interface Props extends InjectedStripeProps {
  theme?: string;
  buttonLabel?: string;
  amount: number;
  currency: string;
  metadata?: { [key: string]: object };
  type: PaymentMethodsEnum;
  visible: boolean;
  onSuccess: () => void;
  onClose?: () => void;
  enableAmountField?: boolean;
  enablePhoneField?: boolean;
}

declare global {
  interface Window {
    QRCode: any;
  }
}

const DigitalPaymentModal = ({
  theme,
  buttonLabel: label,
  amount,
  currency,
  metadata,
  stripe,
  service,
  type,
  visible,
  onClose,
  onSuccess,
  enableAmountField,
  enablePhoneField,
}: Props) => {
  const initBillingDetails = {
    email: '',
    phone: '',
    name: '',
    amount: enableAmountField ? '' : amount,
  };
  const { t } = useLocale();
  const [error, setError] = useState(null);
  const [formError, setFormError] = useState({});
  const [paymentStatus, setPaymentStatus] = useState(PaymentStatus.INIT);
  const [qRCode, setQRCode] = useState(null);
  const [buttonLabel, setButtonLabel] = useState(
    label ||
      (amount &&
        !enableAmountField &&
        `${t('button.pay')} ${formatPrice(amount, currency)}`) ||
      t('button.pay')
  );
  const [billingDetails, setBillingDetails] = useState(initBillingDetails);

  const clearErrors = () => {
    setFormError({});
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe) return;

    clearErrors();
    const validErrors = validFormError(billingDetails);
    if (!isEmpty(validErrors)) {
      setFormError(validErrors);
      setError(t('form.validation.error.tip.bottom'));
      return;
    }

    const worker = new PaymentIntentWorker(service, stripe);
    worker.on(PaymentIntentWorkerEvents.START, () =>
      setPaymentStatus(PaymentStatus.LOADING)
    );
    worker.on(PaymentIntentWorkerEvents.GET_QR_CODE, (qr_code_url) => {
      setQRCode(qr_code_url);
      setPaymentStatus(PaymentStatus.LOADING);
    });
    worker.on(PaymentIntentWorkerEvents.REDIRECTING, () =>
      setButtonLabel(t('button.redirecting'))
    );
    worker.on(PaymentIntentWorkerEvents.ERROR, ({ msg }) => {
      setError(msg);
      setPaymentStatus(PaymentStatus.INIT);
    });
    worker.on(PaymentIntentWorkerEvents.SUCCESS, () =>
      setPaymentStatus(PaymentStatus.SUCCESS)
    );
    worker.start({
      paymentMethodTypes: [type],
      currency,
      amount: billingDetails.amount,
      email: billingDetails.email,
      phone: billingDetails.phone,
      name: billingDetails.name,
      metadata,
    });
  };

  if (paymentStatus === PaymentStatus.SUCCESS) {
    onSuccess();
  }

  const cls = classnames('stripe-express', { ['theme--' + theme]: !!theme });
  return (
    <Modal show={visible} handleClose={onClose} size="sm">
      <form className={cls} onSubmit={handleSubmit}>
        <React.Fragment>
          <ContactSection
            billingDetails={billingDetails}
            setBillingDetails={setBillingDetails}
            error={formError}
            currency={currency}
            enableAmount={enableAmountField}
            enablePhone={enablePhoneField}
          >
            {type === PaymentMethodsEnum.WECHATPAY && (
              <WeChatField QRCodeUrl={qRCode} />
            )}
            {type === PaymentMethodsEnum.ALIPAY && <AlipayField />}
          </ContactSection>
          {error && <Alert message={error} />}
          <SubmitButton
            label={buttonLabel}
            status={paymentStatus}
            error={error}
          />
        </React.Fragment>
      </form>
    </Modal>
  );
};

const PayButton = InjectStripe(
  ({
    type,
    buttonLabel,
    buttonSize = 'md',
    buttonTheme = 'light',
    ...rest
  }) => {
    const { t } = useLocale();
    const [visible, setVisible] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState(PaymentStatus.INIT);
    const handleModalClose = () => {
      setVisible(false);
    };
    const label =
      buttonLabel ||
      (type === PaymentMethodsEnum.ALIPAY
        ? t('button.alipay.pay')
        : t('button.wechat.pay'));

    const handleSuccess = () => {
      setVisible(false);
      setPaymentStatus(PaymentStatus.SUCCESS);
    };
    // For wechat success.
    if (paymentStatus === PaymentStatus.SUCCESS) {
      return (
        <SuccessMessage redirect={rest.redirect} successUrl={rest.successUrl} />
      );
    }
    // For alipay success.
    if (type === PaymentMethodsEnum.ALIPAY && isPaymentCallback()) {
      return (
        <PaymentResult
          apiService={rest.service}
          stripe={rest.stripe}
          redirect={rest.redirect}
          successUrl={rest.successUrl}
          cancelUrl={rest.cancelUrl}
        />
      );
    }

    const cls = classnames([
      'pay-button',
      `pay-button--${buttonSize}`,
      `pay-button--${buttonTheme}`,
    ]);

    return (
      <>
        <div
          className="stripe-express pay-button-container"
          onClick={() => setVisible(true)}
        >
          <button className={cls}>
            <Icon
              name={type === PaymentMethodsEnum.ALIPAY ? 'alipay' : 'wechat'}
            />
            <span className="pay-button-text">{label}</span>
            <span className="pay-button-spinner"></span>
          </button>
        </div>
        {visible ? (
          <DigitalPaymentModal
            {...rest}
            visible={visible}
            type={type}
            onClose={handleModalClose}
            onSuccess={handleSuccess}
          />
        ) : null}
      </>
    );
  }
);

export const WeChatButton = (props) => {
  return <PayButton {...props} type={PaymentMethodsEnum.WECHATPAY} />;
};

export const AlipayButton = (props) => {
  return <PayButton {...props} type={PaymentMethodsEnum.ALIPAY} />;
};
