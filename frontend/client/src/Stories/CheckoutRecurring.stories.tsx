import React from 'react';
import { storiesOf } from '@storybook/react';
import CheckoutPage from '../containers/CheckoutPage';
import Type from '../consts/ElementTypes';
import { WrapperConfigSetter } from './ConfigSetter';
import EventEmitter from '../utils/EventEmitter';
const HOCCheckoutOneTime = WrapperConfigSetter(CheckoutPage);

const defaultConfig = {
  apiKey: 'pk_test_51HW9l5IGJeQMSmQVCyjedO7qaQ3jB4yGO0pfl1bHtObY4E1jjftmbaP5o1yt7PDxLmw6Hv9Zau5dXg56jUR7RBTX000I5fchQT',
  baseUrl: 'http://localhost:4000/demo/api',
  // baseUrl: 'https://api.itstripe.com/demo/api',
  currency: 'eur',
  paymentMethodTypes: ['card'],
  // buttonLabel: 'Pay Now',
  mode: 'subscription',
  item: {
    price: 'price_1IbMBLIGJeQMSmQV5MCB7rNJ',
    quantity: 1
  },
  metadata: {
    key1: 'value1',
    key2: 'value2'
  },
  billingAddressCollection: 'required',
  successUrl: 'https://shop.troyyang.com/success',
  cancelUrl: 'https://shop.troyyang.com/cancel',
};

const prices = [
  {
      "id": "price_1Icit1IGJeQMSmQVDtO67uQk",
      "currency": "usd",
      "unit_amount": "10.00",
      "product": {
          "id": "prod_JFDJ1IysW8aRz5",
          "name": "Simple Product"
      },
      "recurring": {
          "interval": "month",
          "interval_count": 3
      },
      "type": "recurring",
      "created": 1617592439
  },
  {
    "id": "price_1IbMBLIGJeQMSmQV8hutwvpXc",
    "currency": "usd",
    "unit_amount": "100.00",
    "product": {
        "id": "prod_JFDJ1IysW8aRz5",
        "name": "Simple Product Pro"
    },
    "recurring": {
        "interval": "month",
        "interval_count": 1
    },
    "type": "recurring",
    "created": 1617592439
  },
  {
    "id": "price_1IbMBLIGJeQMSmQV8hutwvpXb",
    "currency": "usd",
    "unit_amount": "100.00",
    "product": {
        "id": "prod_JFDJ1IysW8aRz5",
        "name": "Simple Product Pro"
    },
    "recurring": {
        "interval": "month",
        "interval_count": 1
    },
    "type": "recurring",
    "created": 1617592439
  },
  {
    "id": "price_1IbMBLIGJeQMSmQV8hutwvpXa",
    "currency": "usd",
    "unit_amount": "100.00",
    "product": {
        "id": "prod_JFDJ1IysW8aRz5",
        "name": "Simple Product Pro"
    },
    "recurring": {
        "interval": "month",
        "interval_count": 1
    },
    "type": "recurring",
    "created": 1617592439
  }
];

storiesOf('Recurring', module)
  .add('Simple Button', () => {


  window.wp_stripe_express = new EventEmitter();
  window.wp_stripe_express.on('before-session-created', function (session) {
    session.metadata = {
      'abcd': '1234'
    };
  });

    const config = {
      ...defaultConfig,
      mode: 'subscription',
      item: {
        price: 'price_1IbMBLIGJeQMSmQV5MCB7rNJ',
        quantity: 1
      },
      prices
    };
    return <HOCCheckoutOneTime type={Type.Subscription_Single_Button} {...config}  theme="purple" />;
  })
  .add('TEST Button', () => {
    const config = {
      ...defaultConfig,
      mode: 'subscription',
      item: {
        price: 'price_1IbMBLIGJeQMSmQV5MCB7rNJ',
        quantity: 1
      },
      prices
    };
    // const config = {
    //   ...defaultConfig,
      // ...{
      //   "item": {
      //     "price": "price_1KKSztLMviHHUlpYvuogCVfK",
      //     "quantity": 1
      //   },
      //   "metadata": [],
      //   "mode": "payment",
      //   "billingAddressCollection": true,
      //   "shippingAddressCollection": true,
      //   "submitType": "auto",
      //   "paymentMethodTypes": [
      //     "card"
      //   ],
      //   "buttonLabel": "One time defined in stripe",
      // }
    // };
    return <HOCCheckoutOneTime type={Type.Subscription_List} {...config}  theme="purple" />;
  });