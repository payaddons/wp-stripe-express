import React, { useEffect } from 'react';
import { loadStripe, Stripe, StripeElements } from '@stripe/stripe-js';
import { Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import { getInstance } from '../i18n/I18nSource';
import omit from 'lodash/omit';
import StripeService from '../api/stripeCall';

type Props = {
  apiKey: string;
  baseUrl?: string;
  language?: string;
};

export interface InjectedStripeProps {
  stripe: Stripe;
  elements: StripeElements;
  service: StripeService;
}

const injectedComponent = <P extends InjectedStripeProps>(
  WrappedComponent: React.ComponentType<P>
) => {
  return (props: Props) => {
    const stripe = useStripe();
    const elements = useElements();
    const service = new StripeService(props.baseUrl);

    useEffect(() => {
      getInstance().changeLanguage(props.language || navigator.language);
    }, []);
    return (
      <WrappedComponent
        {...omit(props, 'apiKey', 'baseUrl', 'language')}
        stripe={stripe}
        elements={elements}
        service={service}
      />
    );
  };
};

export default <P extends object>(WrappedComponent: React.ComponentType<P>) => {
  const InjectedComponent = injectedComponent(WrappedComponent);
  return (props: Props & P) => {
    return (
      <Elements stripe={loadStripe(props.apiKey)}>
        <InjectedComponent {...props} />
      </Elements>
    );
  };
};
