import React from 'react';
import { storiesOf } from '@storybook/react';
import CheckoutPage from '../containers/CheckoutPage';
import Type from '../consts/ElementTypes';
import { WrapperConfigSetter } from './ConfigSetter';
const HOCCheckoutOneTime = WrapperConfigSetter(CheckoutPage);

const defaultConfig = {
  apiKey: 'pk_test_51HW9l5IGJeQMSmQVCyjedO7qaQ3jB4yGO0pfl1bHtObY4E1jjftmbaP5o1yt7PDxLmw6Hv9Zau5dXg56jUR7RBTX000I5fchQT',
  baseUrl: 'http://127.0.0.1:9000/wp-json/stripe-express/v1/stripehook',
  // baseUrl: 'https://api.itstripe.com/demo/api',
  currency: 'eur',
  // paymentMethodTypes: ['card'],
  // buttonLabel: 'Pay Now',
  item: {
    amount: 10,
    name: 'soccer ball',
    quantity: 1,
    description: '',
    images: ['https://picsum.photos/300/300'],
  },
  automaticTax: false,
  allowPromotionCodes: true,
  taxBehavior: 'exclusive',
  metadata: {
    key1: 'value1',
    key2: 'value2'
  },
  submitType: "book",
  billingAddressCollection: 'required',
  successUrl: 'https://shop.troyyang.com/success',
  cancelUrl: 'https://shop.troyyang.com/cancel',
};

storiesOf('CheckoutOneTime', module)
  .add('Simple Button', () => {
    return <HOCCheckoutOneTime type={Type.Button} {...defaultConfig} />;
  })
  .add('Simple Button with priceID', () => {
    const config = JSON.parse(JSON.stringify(defaultConfig));
    config.item.price = 'price_1K7LwHIGJeQMSmQV6BCLSdrd'; // one time price
    
    return <HOCCheckoutOneTime type={Type.Button} {...config} />;
  })
  .add('Simple Button with subscribe mode', () => {
    const config = JSON.parse(JSON.stringify(defaultConfig));
    config.mode = 'subscription';
    delete config.submitType;
    config.automaticTax = true;
    config.item.price = 'price_1Icit1IGJeQMSmQVDtO67uQk'; // subscribe price
    
    return <HOCCheckoutOneTime type={Type.Button} {...config} />;
  })
  .add('Simple Button with Error', () => {
    const config = JSON.parse(JSON.stringify(defaultConfig));
    config.item.name = '';
    return <HOCCheckoutOneTime type={Type.Button}  {...config} />;
  })
  .add('Product with image', () => {
    return <HOCCheckoutOneTime type={Type.Product}  {...defaultConfig} />;
  })
  .add('Donate', () => {
    const config = {
      ...defaultConfig,
      buttonLabel: 'Donate Now',
      submitType: 'donate',
    };
    return <HOCCheckoutOneTime type={Type.Donation} {...config} />;
  })
  .add('Custom Input', () => {
    const config = {
      ...defaultConfig,
      submitType: 'donate',
    };
    return <HOCCheckoutOneTime type={Type.Input} {...config} />;
  })
  .add('Custom Input With TAX', () => {
    const config = {
      ...defaultConfig,
      automaticTax: true,
    };
    return <HOCCheckoutOneTime type={Type.Input} {...config} />;
  })
  .add('Use url params', () => {
    const config = {
      ...defaultConfig,
      useUrlParms: true,
    };
    return <HOCCheckoutOneTime type={Type.Input} {...config} />;
  })
  .add('multi themes', () => {
   return <>
     <HOCCheckoutOneTime type={Type.Input} {...defaultConfig} />
     <HOCCheckoutOneTime type={Type.Input} {...defaultConfig} theme="dark" />
     <HOCCheckoutOneTime type={Type.Input} {...defaultConfig} theme="purple" />
     <HOCCheckoutOneTime type={Type.Input} {...defaultConfig} theme="indigo" />
     <HOCCheckoutOneTime type={Type.Input} {...defaultConfig} theme="pink" />
     <HOCCheckoutOneTime type={Type.Input} {...defaultConfig} theme="red" />
     <HOCCheckoutOneTime type={Type.Input} {...defaultConfig} theme="orange" />
     <HOCCheckoutOneTime type={Type.Input} {...defaultConfig} theme="yellow" />
     <HOCCheckoutOneTime type={Type.Input} {...defaultConfig} theme="green" />
   </> 
  })
  .add('Exception', () => {
    const config = JSON.parse(JSON.stringify(defaultConfig));
    config.item.name = '';
    return <HOCCheckoutOneTime type={Type.Input} {...config} />;
  });
