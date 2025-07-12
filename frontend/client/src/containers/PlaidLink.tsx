import React, { useCallback, useState } from 'react';
import StripeExpress from '../components/StripeExpress';
import StripeService from '../api/stripeCall';
import ContactSection from '../components/ContactSection';
import { SuccessMessage } from '../components/PaymentResult';
import SubmitButton, { PaymentStatus } from '../components/SubmitButton';
import isEmpty from 'lodash/isEmpty';
import PlaidLink from '../components/Plaid/PlaidLink';
import { validFormError } from '../utils/Validation';
import { formatPrice } from '../utils/Currency';
import useLocale from '../i18n/useLocale';
import Alert from '../components/Alert';

interface Props {
  baseUrl: string;
  amount: number;
  theme?: string;
  desc?: string;
  successUrl?: string;
  cancelUrl?: string;
  buttonLabel?: string;
  enablePhoneField?: boolean;
  enableAmountField?: boolean;
  metadata?: { [key: string]: object };
}

interface PlaidAccount {
  publicToken: string;
  accountId: string;
}

export default ({
  baseUrl,
  successUrl,
  theme,
  amount,
  buttonLabel,
  enablePhoneField,
  enableAmountField,
  desc,
  metadata,
  ...rest
}: Props) => {
  const initBillingDetails = {
    email: '',
    phone: '',
    name: '',
    amount: enableAmountField ? '' : amount,
  };
  const service = new StripeService(baseUrl);

  const { t } = useLocale();
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState(null);
  const [formError, setFormError] = useState({});
  const [billingDetails, setBillingDetails] = useState(initBillingDetails);
  const [paymentStatus, setPaymentStatus] = useState(PaymentStatus.INIT);
  const [plaidAccount, setPlaidAccount] = useState<PlaidAccount>(null);

  const clearErrors = () => {
    setFormError({});
    setError('');
  };

  const fetchToken = useCallback(async () => {
    setPaymentStatus(PaymentStatus.LOADING);
    const { link_token } = await service.createPlaidLinkToken();
    setToken(link_token);
  }, [token]);

  const handleLinkSuccess = useCallback(
    async (publicToken, accountId) => {
      setPlaidAccount({
        publicToken,
        accountId,
      });
    },
    [plaidAccount]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearErrors();
    const validErrors = validFormError(billingDetails);
    if (!isEmpty(validErrors)) {
      setFormError(validErrors);
      setError(t('form.validation.error.tip.bottom'));
      return;
    }

    try {
      // Get Link to connect
      if (!token) {
        await fetchToken();
        return;
      }
      // Ready to pay
      // In case user close the plaid dialog.
      if (!plaidAccount) {
        setToken(null);
        await fetchToken();
        return;
      }
      setPaymentStatus(PaymentStatus.LOADING);
      await service.processPlaidLink({
        ...plaidAccount,
        ...billingDetails,
        metadata,
        desc,
      });
      setPaymentStatus(PaymentStatus.SUCCESS);
    } catch (ex) {
      console.log(ex);
      setError(ex);
      setPaymentStatus(PaymentStatus.INIT);
    }
  };
  if (paymentStatus === PaymentStatus.SUCCESS) {
    return <SuccessMessage redirect={rest.redirect} successUrl={successUrl} />;
  }

  const getDefaultLabel = () => {
    if (amount) {
      return `${t('button.pay')} ${formatPrice(amount, 'usd')}`;
    }
    return t('button.pay');
  };

  return (
    <StripeExpress theme={theme}>
      <ContactSection
        error={formError}
        billingDetails={billingDetails}
        setBillingDetails={setBillingDetails}
        currency={'usd'}
        enableAmount={enableAmountField}
        enablePhone={enablePhoneField}
      />
      {token && (
        <PlaidLink
          token={token}
          onLinkError={setError}
          onLinkSuccess={handleLinkSuccess}
          onReady={() => {
            setPaymentStatus(PaymentStatus.INIT);
          }}
        />
      )}
      {error && <Alert message={error} />}
      <SubmitButton
        onClick={handleSubmit}
        error={error}
        label={buttonLabel || getDefaultLabel()}
        status={paymentStatus}
      />
    </StripeExpress>
  );
};
