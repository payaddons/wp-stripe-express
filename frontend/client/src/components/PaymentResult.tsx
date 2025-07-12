import React, { useEffect, useRef, useState } from 'react';
import StripeExpress from './StripeExpress';
import Icon from './Icon';
import PaymentIntentWorker, {
  PaymentIntentWorkerEvents,
} from '../stripe/PaymentIntentWorker';
import Spinner from './Spinner';
import useLocale from '../i18n/useLocale';
import './PaymentResult.scss';

export const SuccessMessage = ({ redirect, successUrl, theme }: any) => {
  const ref = useRef<HTMLDivElement>();
  const { t } = useLocale();
  useEffect(() => {
    const element = ref.current;
    element &&
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
        inline: 'nearest',
      });
    if (redirect && successUrl) {
      window.location.replace(successUrl);
    }
  }, []);
  return (
    <StripeExpress theme={theme} ref={ref} className="payment-result">
      <div className="status-section success">
        <Icon name="checked" />
        <div>
          <div className="title">{t('payment.result.success.title')}</div>
          <span className="description">
            {t('payment.result.success.desc')}
          </span>
        </div>
      </div>
    </StripeExpress>
  );
};

export const FailedMessage = ({
  error = '',
  redirect,
  cancelUrl,
  theme,
}: any) => {
  const ref = useRef<HTMLDivElement>();
  const { t } = useLocale();
  useEffect(() => {
    const element = ref.current;
    element &&
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
        inline: 'nearest',
      });
    if (redirect && cancelUrl) {
      window.location.replace(cancelUrl);
    }
  }, []);
  return (
    <StripeExpress theme={theme} ref={ref} className="payment-result">
      <div className="status-section error">
        <Icon name="close_circle" />
        <div>
          <div className="title">{t('payment.result.error.title')}</div>
          <span className="description">
            {t('payment.result.error.desc')}
            {error && (
              <span className="error-message">
                {t('payment.result.error.reason')}: {error}
              </span>
            )}
          </span>
        </div>
      </div>
    </StripeExpress>
  );
};

export const isPaymentCallback = () => {
  const url = new URL(window.location.href);
  return (
    !!url.searchParams.get('source') || !!url.searchParams.get('payment_intent')
  );
};

interface Props {
  apiService: any;
  stripe?: any;
  redirect?: boolean;
  successUrl?: string;
  cancelUrl?: string;
}

export default ({
  stripe,
  apiService,
  redirect,
  successUrl,
  cancelUrl,
  theme,
}: Props) => {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStatus = async () => {
      setLoading(true);
      const url = new URL(window.location.href);
      if (url.searchParams.get('payment_intent') && stripe) {
        const worker = new PaymentIntentWorker(apiService, stripe);
        worker.on(PaymentIntentWorkerEvents.ERROR, ({ msg }) => {
          setError(msg);
          setSuccess(false);
          setLoading(false);
        });
        worker.on(PaymentIntentWorkerEvents.SUCCESS, () => {
          setSuccess(true);
          setLoading(false);
        });
        worker.checkStatus(url.searchParams.get('payment_intent'));
      }
    };
    loadStatus();
  }, [stripe]);

  if (success) {
    return (
      <SuccessMessage
        theme={theme}
        redirect={redirect}
        successUrl={successUrl}
      />
    );
  } else if (error) {
    return (
      <FailedMessage
        theme={theme}
        error={error}
        redirect={redirect}
        cancelUrl={cancelUrl}
      />
    );
  }

  return (
    <div className="stripe-express payment-result">
      {loading && <Spinner />}
    </div>
  );
};
