import React from 'react';
import { storiesOf } from '@storybook/react';
import CheckoutCardForm from '../containers/CheckoutCardForm';
import { WrapperConfigSetter } from './ConfigSetter';
const HOCCheckoutForm = WrapperConfigSetter(CheckoutCardForm);

const config = {
  apiKey: 'pk_test_51HW9l5IGJeQMSmQVCyjedO7qaQ3jB4yGO0pfl1bHtObY4E1jjftmbaP5o1yt7PDxLmw6Hv9Zau5dXg56jUR7RBTX000I5fchQT',
  baseUrl: 'http://localhost:4000/demo/api',
  buttonLabel: 'Pay now!',
  amount: 25.0,
  currency: 'eur',
  metadata: {
    key1: 'value1',
    key2: 'value2'
  },
};

storiesOf('CheckoutCardForm', module)
.add('default', () => {
  return <HOCCheckoutForm {...config} />;
})
.add('custom amount', () => {
  return <HOCCheckoutForm {...config} enableAmountField enablePhoneField />;
})
.add('redirect', () => {
  return <HOCCheckoutForm {...config} redirect successUrl={'https://test.com/thankyou'} cancelUrl={'https://test.com/failed'}/>;
});
