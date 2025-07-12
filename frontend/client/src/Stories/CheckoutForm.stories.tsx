import React from 'react';
import { storiesOf } from '@storybook/react';
import CheckoutForm from '../containers/CheckoutForm';
import { WrapperConfigSetter } from './ConfigSetter';
const HOCCheckoutForm = WrapperConfigSetter(CheckoutForm);

const config = {
  // language: 'zh-Hans',
  apiKey: 'pk_test_51HW9l5IGJeQMSmQVCyjedO7qaQ3jB4yGO0pfl1bHtObY4E1jjftmbaP5o1yt7PDxLmw6Hv9Zau5dXg56jUR7RBTX000I5fchQT',
  // baseUrl: 'http://localhost:4000/demo/api',
  baseUrl: 'https://api.itstripe.com/demo/api',
  // buttonLabel: 'Pay Now',
  amount: 25.0,
  customAmount: true,
  methods: ['card', 'alipay', 'wechat_pay', 'iban', 'ideal'],
  currency: 'usd',
  metadata: {
    key1: 'value1',
    key2: 'value2'
  },
};

storiesOf('CheckoutForm', module)
.add('default', () => {
  return <HOCCheckoutForm {...config} />;
})
.add('dark theme', () => {
  return <HOCCheckoutForm {...config} theme="dark" />;
})
.add('custom amount', () => {
  return <HOCCheckoutForm {...config} enableAmountField enablePhoneField />;
})
.add('redirect', () => {
  return <HOCCheckoutForm {...config} redirect successUrl={'https://test.com/thankyou'} cancelUrl={'https://test.com/failed'}/>;
});
