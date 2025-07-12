import React, { useState, useEffect } from 'react';
import uniqueId from 'lodash/uniqueId';
import { loadStripe } from '@stripe/stripe-js';
import {
  PaymentElement,
  Elements,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import CurrencyInput from '../components/CurrencyInput';
import StripeExpress from '../components/StripeExpress';
import { SuccessMessage, FailedMessage } from '../components/PaymentResult';
import useLocale from '../i18n/useLocale';
import { formatPrice, getMinimum } from '../utils/Currency';
import StripeService from '../api/stripeCall';
import Spinner from '../components/Spinner';
import SubmitButton, { PaymentStatus } from '../components/SubmitButton';
import ThemesMapping, { THEME } from '../consts/PaymentElementThemes';
import Alert from '../components/Alert';
import { PaymentIntentStatus } from '../stripe/PaymentIntentWorker';
import './PaymentElementForm.scss';

const PaymentElementForm = ({
  buttonLabel,
  theme,
  currency,
  amount,
  setAmount,
  enableAmountField,
  methods,
  automaticPaymentMethods,
  apiService,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const { t } = useLocale();

  const [error, setError] = useState(null);
  const [amountError, setAmountError] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(PaymentStatus.INIT);

  const clearErrors = () => {
    setError('');
    setAmountError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!amount) {
      setAmountError(t('form.validation.error.invalid'));
      return;
    }

    if (!stripe) return;
    clearErrors();
    setPaymentStatus(PaymentStatus.LOADING);

    // Trigger form validation and wallet collection
    const { error: submitError } = await elements.submit();
    if (submitError) {
      setError(submitError?.message);
      setPaymentStatus(PaymentStatus.INIT);
      return;
    }
    const paymentIntent = {
      paymentMethodTypes: methods,
      currency,
      amount: !amount ? getMinimum(currency) * 2 : amount,
    };
    if (automaticPaymentMethods) {
      paymentIntent.paymentMethodTypes = [];
      paymentIntent.automaticPaymentMethods = true;
    }
    (window as any).wp_stripe_express?.emit(
      'before-payment-intent-created',
      paymentIntent
    );
    const { clientSecret, id } = await apiService.createPaymentIntent(
      paymentIntent
    );
    if (id && enableAmountField) {
      try {
        await apiService.updatePaymentIntent(id, {
          amount,
        });
      } catch (ex) {
        setError(ex.message);
        setPaymentStatus(PaymentStatus.INIT);
        return;
      }
    }

    const { error } = await stripe.confirmPayment({
      clientSecret,
      elements,
      confirmParams: {
        return_url: window.location.href,
      },
    });
    if (error.type === 'card_error' || error.type === 'validation_error') {
      setError(error.message);
    } else {
      setError('An unexpected error occured.');
    }
    setPaymentStatus(PaymentStatus.INIT);
  };

  return (
    <StripeExpress theme={theme} className="payment-element-container">
      <PaymentElement />
      {enableAmountField && (
        <div className="form-group">
          <label>{t('form.amount.label')}</label>
          <CurrencyInput
            id={uniqueId('amount_')}
            name="amount"
            type="text"
            required
            autoComplete="amount"
            value={amount}
            error={amountError}
            onChange={setAmount}
            currency={currency}
          />
        </div>
      )}
      <SubmitButton
        label={buttonLabel}
        status={paymentStatus}
        error={error}
        onClick={handleSubmit}
      />
      {error && <Alert message={error} />}
    </StripeExpress>
  );
};

const ConnectedPaymentElementForm = ({
  apiKey,
  baseUrl,
  buttonLabel,
  amount: defaultAmount,
  currency,
  stripeTheme = THEME.STRIPE,
  appearance = {},
  enableAmountField,
  methods,
  automaticPaymentMethods = false,
  theme,
  ...rest
}) => {
  const { t } = useLocale();
  const [success, setSuccess] = useState(null);
  const [paymentError, setPaymentError] = useState(null);
  const [amount, setAmount] = useState(
    defaultAmount === 0 ? '' : defaultAmount
  );
  const apiService = new StripeService(baseUrl);

  const pi = new URLSearchParams(window.location.search).get('payment_intent');

  const fetchPaymentResult = async () => {
    if (!apiService) {
      return;
    }

    const {
      paymentIntent: { status, last_payment_error },
    } = await apiService.getPaymentIntentStatus(pi);
    switch (status) {
      case PaymentIntentStatus.succeeded:
      case PaymentIntentStatus.processing:
        setSuccess('Payment succeeded!');
        break;
      case PaymentIntentStatus.canceled:
      case PaymentIntentStatus.requires_payment_method:
        setPaymentError(
          last_payment_error ||
            'Your payment was not successful, please try again.'
        );
        break;
      default:
        setPaymentError(last_payment_error || 'Something went wrong.');
        break;
    }
  };

  useEffect(() => {
    pi && fetchPaymentResult();
  }, [apiService]);

  if (success) {
    return <SuccessMessage theme={theme} />;
  }
  if (paymentError) {
    return <FailedMessage theme={theme} error={paymentError} />;
  }
  if (pi) {
    return (
      <StripeExpress theme={theme} style={{ textAlign: 'center' }}>
        <Spinner />
      </StripeExpress>
    );
  }

  const defaultLabel =
    buttonLabel ||
    (amount && `${t('button.pay')} ${formatPrice(amount, currency)}`) ||
    t('button.pay');

  const elementOptions = {
    mode: 'payment',
    currency,
    amount: Math.round(!amount ? getMinimum(currency) * 2 : amount) * 100,
    appearance: {
      ...ThemesMapping[stripeTheme],
      ...appearance,
    },
    loader: 'always',
  };
  if (!automaticPaymentMethods && methods.length) {
    elementOptions.paymentMethodTypes = methods;
  }

  return (
    <Elements stripe={loadStripe(apiKey)} options={elementOptions}>
      <PaymentElementForm
        enableAmountField={enableAmountField}
        buttonLabel={defaultLabel}
        apiService={apiService}
        setAmount={setAmount}
        currency={currency}
        amount={amount}
        theme={theme}
        methods={methods}
        automaticPaymentMethods={automaticPaymentMethods}
        {...rest}
      />
    </Elements>
  );
};

export default ConnectedPaymentElementForm;
