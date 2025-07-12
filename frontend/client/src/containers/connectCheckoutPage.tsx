import React, { useState } from 'react';
import has from 'lodash/has';
import isEmpty from 'lodash/isEmpty';
import get from 'lodash/get';
import StripeExpress from '../components/StripeExpress';
import { formatPrice } from '../utils/Currency';
import StripeService from '../api/stripeCall';
import useLocale from '../i18n/useLocale';
import injectStripe from './injectStripe';

export interface Props {
  theme?: string;
  values: any;
  cancelUrl: string;
  successUrl: string;
  currency: string;
  buttonLabel?: string;
  automaticTax?: boolean;
  taxBehavior?: 'inclusive' | 'exclusive';
  allowPromotionCodes?: boolean;
  paymentMethodTypes?: string[];
  service: StripeService;
  elements: any;
  stripe: any;
}

export interface InjectedProps extends Props {
  onSubmit: (e, values) => void;
  error: string;
  processing: boolean;
}

const validateCheckoutSectionItem = (item) => {
  if (
    has(item, 'price_data.product_data.description') &&
    isEmpty(get(item, 'price_data.product_data.description'))
  ) {
    delete item.price_data.product_data.description;
  }
  if (
    has(item, 'price_data.product_data.images') &&
    isEmpty(get(item, 'price_data.product_data.images'))
  ) {
    delete item.price_data.product_data.images;
  }
  return item;
};

export default (Component: React.ComponentType<InjectedProps>) => {
  return injectStripe((props: Props) => {
    const { t } = useLocale();
    const {
      elements,
      theme,
      stripe,
      service,
      currency,
      values,
      buttonLabel,
      automaticTax,
      allowPromotionCodes,
      taxBehavior = 'inclusive',
      ...rest
    } = props;
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);

    const handleSubmit = async (e, newValues): Promise<void> => {
      e.preventDefault();
      if (!stripe) return;

      setError('');
      setProcessing(true);

      const formatedValues = validateCheckoutSectionItem(newValues);
      if (formatedValues.price_data && automaticTax) {
        formatedValues.price_data.tax_behavior = taxBehavior;
      }
      try {
        const session = {
          item: { ...formatedValues },
          automaticTax,
          allowPromotionCodes,
          ...rest,
        };

        (window as any).wp_stripe_express?.emit(
          'before-session-created',
          session
        );
        const { sessionId } = await service.createSession(session);
        const { error: err } = await stripe.redirectToCheckout({ sessionId });
        if (err) {
          setError(err);
        }
      } catch (e) {
        setError(e);
      }

      setProcessing(false);
    };
    const getDefaultLabel = () => {
      if (props.values.amount && currency) {
        return `${t('button.pay')} ${formatPrice(
          props.values.amount,
          currency
        )}`;
      }
      return t('button.pay');
    };
    return (
      <StripeExpress theme={theme}>
        <Component
          buttonLabel={buttonLabel || getDefaultLabel()}
          error={error}
          values={values}
          currency={currency}
          processing={processing}
          onSubmit={handleSubmit}
          {...rest}
        />
      </StripeExpress>
    );
  });
};
