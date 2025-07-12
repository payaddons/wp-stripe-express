import React from 'react';
import { storiesOf } from '@storybook/react';
import ContactForm7Addon from '../containers/ContactForm7Addon';
import Type from '../consts/ElementTypes';
import { WrapperConfigSetter } from './ConfigSetter';
const HOCCheckoutOneTime = WrapperConfigSetter(ContactForm7Addon);

// const wpcf7submitevent = new CustomEvent('wpcf7mailsent', { detail: { customName: 'xxx'} });
//document.dispatchEvent(wpcf7submitevent);

const defaultConfig = {
  apiKey: 'pk_test_51HW9l5IGJeQMSmQVCyjedO7qaQ3jB4yGO0pfl1bHtObY4E1jjftmbaP5o1yt7PDxLmw6Hv9Zau5dXg56jUR7RBTX000I5fchQT',
  baseUrl: 'http://localhost:4000/demo/api',
  // baseUrl: 'https://api.itstripe.com/demo/api',
  currency: 'eur',
  paymentMethodTypes: ['card', 'alipay', 'sofort', 'eps'],
  // buttonLabel: 'Pay Now',
  item: {
    amount: 10,
    name: 'soccer ball',
    quantity: 1,
    description: '',
    images: ['https://picsum.photos/300/300'],
  },
  metadata: {
    key1: 'value1',
    key2: 'value2'
  },
  automaticTax: true,
  taxBehavior: 'exclusive',
  billingAddressCollection: 'required',
  successUrl: 'https://shop.troyyang.com/success',
  cancelUrl: 'https://shop.troyyang.com/cancel',
};

storiesOf('Contact Form 7', module)
  .add('Simple', () => {
    return <HOCCheckoutOneTime type={Type.CF7_REDIRECT} {...defaultConfig} />;
  });
