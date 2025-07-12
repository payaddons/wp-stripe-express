import React from 'react';
import { storiesOf } from '@storybook/react';
import PaymentElementForm from '../containers/PaymentElementForm';
import { THEME } from '../consts/PaymentElementThemes';
import { WrapperConfigSetter } from './ConfigSetter';
const HOCCheckoutForm = WrapperConfigSetter(PaymentElementForm);

const config = {
  apiKey: 'pk_test_51HW9l5IGJeQMSmQVCyjedO7qaQ3jB4yGO0pfl1bHtObY4E1jjftmbaP5o1yt7PDxLmw6Hv9Zau5dXg56jUR7RBTX000I5fchQT',
  // baseUrl: 'http://localhost:4000/demo/api',
  // baseUrl: 'https://api.itstripe.com/demo/api',
  baseUrl: 'http://127.0.0.1:9000/wp-json/stripe-express/v1/stripehook',
  buttonLabel: 'Pay now!',
  amount: 20,
  currency: 'usd',
  // methods: ['card', 'alipay', 'wechat_pay', 'ideal'],
  methods: ['card', 'alipay', 'wechat_pay'],
  metadata: {
    key1: 'value1',
    key2: 'value2'
  },
  successUrl: 'https://shop.troyyang.com/success',
  
};

//https://stripe.com/docs/stripe-js/appearance-api

storiesOf('PaymentElementForm', module)
.add('default', () => {
  return <HOCCheckoutForm {...config} />;
})
.add('auto methods', () => {
  return <HOCCheckoutForm {...config} automaticPaymentMethods />;
})
.add('custom amount', () => {
  return <HOCCheckoutForm {...config} enableAmountField amount={0} stripeTheme={THEME.NIGHT} />;
})
.add('themes', () => {
  const appearance = {
    // labels: 'floating'
  };
  return <HOCCheckoutForm {...config} theme={'dark'} stripeTheme={THEME.NIGHT} appearance={appearance} />;
});
