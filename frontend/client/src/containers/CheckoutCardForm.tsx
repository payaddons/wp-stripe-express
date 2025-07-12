import React, { useState } from 'react';
import { CardElement } from '@stripe/react-stripe-js';
import StripeExpress from '../components/StripeExpress';
import InjectStripe from './injectStripe';
import { CardField } from '../components/Field';
import SubmitButton, { PaymentStatus } from '../components/SubmitButton';
import { SuccessMessage } from '../components/PaymentResult';
import ContactSection from '../components/ContactSection';
import useLocale from '../i18n/useLocale';
import Alert from '../components/Alert';
import { formatPrice } from '../utils/Currency';
import { validFormError } from '../utils/Validation';
import isEmpty from 'lodash/isEmpty';

const CheckoutCardForm = ({
  buttonLabel,
  amount,
  currency,
  stripe,
  elements,
  service,
  metadata,
  redirect,
  successUrl,
  // cancelUrl,
  enableAmountField,
  enablePhoneField,
}) => {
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

    setPaymentStatus(PaymentStatus.LOADING);
    const paymentIntent = {
      email: billingDetails.email,
      amount: billingDetails.amount,
      currency,
      metadata,
    };
    try {
      (window as any).wp_stripe_express?.emit(
        'before-payment-intent-created',
        paymentIntent
      );
      const { id, clientSecret } = await service.createPaymentIntent(
        paymentIntent
      );
      const billingOptions = {
        name: billingDetails.name,
        email: billingDetails.email,
      };
      if (enablePhoneField && billingDetails.phone) {
        billingOptions.phone = billingDetails.phone;
      }
      const { error: err } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: billingOptions,
        },
        receipt_email: billingDetails.email,
      });
      if (err) {
        setError(err.message);
        setPaymentStatus(PaymentStatus.INIT);
      }
      const { paymentIntent: intent } = await service.getPaymentIntentStatus(
        id
      );
      if (intent && intent.status === 'succeeded') {
        setPaymentStatus(PaymentStatus.SUCCESS);
        setBillingDetails(initBillingDetails);
      }
    } catch ({ message }) {
      setError(message);
      setPaymentStatus(PaymentStatus.INIT);
    }
  };
  if (paymentStatus === PaymentStatus.SUCCESS) {
    return <SuccessMessage redirect={redirect} successUrl={successUrl} />;
  }
  return (
    <StripeExpress>
      <ContactSection
        billingDetails={billingDetails}
        setBillingDetails={setBillingDetails}
        error={formError}
        currency={currency}
        enableAmount={enableAmountField}
        enablePhone={enablePhoneField}
      >
        <CardField
          id="card"
          label={t('form.card.label')}
          onChange={(e) => {
            setError(e.error && e.error.message);
          }}
        />
      </ContactSection>

      <div className="sr-field-error" id="card-errors" role="alert"></div>
      {error && <Alert message={error} />}
      <SubmitButton
        label={
          buttonLabel ||
          (amount &&
            !enableAmountField &&
            `${t('button.pay')} ${formatPrice(amount, currency)}`) ||
          t('button.pay')
        }
        status={paymentStatus}
        error={error}
        onClick={handleSubmit}
      />
    </StripeExpress>
  );
};

export default InjectStripe(CheckoutCardForm);
