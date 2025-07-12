import React, { useState, useEffect } from 'react';
import { CardElement } from '@stripe/react-stripe-js';
import StripeExpress from '../components/StripeExpress';
import isEmpty from 'lodash/isEmpty';
import '../scss/main.scss';
import ContactSection from '../components/ContactSection';
import Alert from '../components/Alert';
import PaymentIntentWorker, {
  PaymentIntentWorkerEvents,
} from '../stripe/PaymentIntentWorker';
import PaymentMethodsSection from '../components/PaymentFields/PaymentMethodsSection';
import SubmitButton, { PaymentStatus } from '../components/SubmitButton';
import PaymentResult, {
  isPaymentCallback,
  SuccessMessage,
} from '../components/PaymentResult';
import { formatPrice } from '../utils/Currency';
import { validFormError } from '../utils/Validation';
import InjectStripe from './injectStripe';
import useLocale from '../i18n/useLocale';

declare global {
  interface Window {
    QRCode: any;
  }
}

const Checkout = ({
  theme,
  buttonLabel: defaultLabel,
  amount,
  currency,
  stripe,
  service,
  elements,
  methods,
  metadata,
  redirect,
  successUrl,
  cancelUrl,
  // Field Options
  enableAmountField,
  enablePhoneField,
}) => {
  const { t } = useLocale();
  const [error, setError] = useState(null);
  const [formError, setFormError] = useState({});
  const [paymentStatus, setPaymentStatus] = useState(PaymentStatus.INIT);
  const [paymentMethod, setPaymentMethod] = useState(methods[0]);
  const [buttonLabel, setButtonLabel] = useState(
    defaultLabel ||
      (amount &&
        !enableAmountField &&
        `${t('button.pay')} ${formatPrice(amount, currency)}`) ||
      t('button.pay')
  );
  const [qRCode, setQRCode] = useState(null);
  const [billingDetails, setBillingDetails] = useState({
    email: '',
    phone: '',
    name: '',
    amount: enableAmountField ? '' : amount,
  });

  useEffect(() => {
    setPaymentMethod(methods[0]);
  }, [methods]);

  const clearErrors = () => {
    setFormError({});
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe) return;

    if (paymentStatus !== PaymentStatus.INIT) return;

    clearErrors();
    const validErrors = validFormError(billingDetails);
    if (!isEmpty(validErrors)) {
      setFormError(validErrors);
      setError(t('form.validation.error.tip.bottom'));
      return;
    }

    setPaymentStatus(PaymentStatus.LOADING);
    const paymentData = {
      paymentMethodTypes: [paymentMethod],
      currency,
      amount: billingDetails.amount,
      email: billingDetails.email,
      name: billingDetails.name,
      phone: billingDetails.phone,
      metadata,
    };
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
    worker.start(paymentData, elements.getElement(CardElement));
  };

  if (isPaymentCallback()) {
    return (
      <PaymentResult
        apiService={service}
        stripe={stripe}
        redirect={redirect}
        successUrl={successUrl}
        cancelUrl={cancelUrl}
      />
    );
  }

  if (paymentStatus === PaymentStatus.SUCCESS) {
    return <SuccessMessage redirect={redirect} successUrl={successUrl} />;
  }

  return (
    <StripeExpress theme={theme}>
      <ContactSection
        billingDetails={billingDetails}
        setBillingDetails={setBillingDetails}
        error={formError}
        currency={currency}
        enableAmount={enableAmountField}
        enablePhone={enablePhoneField}
      />
      <PaymentMethodsSection
        supportedMethods={methods}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        setError={setError}
        qrCode={qRCode}
      />

      {error && <Alert message={error} />}
      <SubmitButton
        label={buttonLabel}
        status={paymentStatus}
        error={error}
        onClick={handleSubmit}
      />
    </StripeExpress>
  );
};

export default InjectStripe(Checkout);
