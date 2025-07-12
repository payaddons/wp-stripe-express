import React from 'react';
import { storiesOf } from '@storybook/react';
import { AlipayButton, WeChatButton } from '../containers/DigitalPayment';
import PaymentRequestButton from '../containers/PaymentRequestButton';
import { WrapperConfigSetter } from './ConfigSetter';
const HOCAlipayButton = WrapperConfigSetter(AlipayButton);
const HOCWeChatButton = WrapperConfigSetter(WeChatButton);

const config = {
  // language: 'zh-Hans',
  apiKey: 'pk_test_51HW9l5IGJeQMSmQVCyjedO7qaQ3jB4yGO0pfl1bHtObY4E1jjftmbaP5o1yt7PDxLmw6Hv9Zau5dXg56jUR7RBTX000I5fchQT',
  amount: 100.0,
  currency: 'eur',
  // baseUrl: 'http://localhost:4000/demo/api',
  baseUrl: 'https://api.itstripe.com/demo/api',
  metadata: {
    key1: 'value1',
    key2: 'value2'
  },
};

storiesOf('DigitalPayment', module)
  .add('Alipay & WeChat', () => {
    return (
      <>
      <HOCAlipayButton {...config} />
      <HOCWeChatButton {...config} buttonLabel={'custom pay button'}/>
      </>
    );
  })

  .add('Alipay & WeChat themes & Size', () => {
    return (
      <>
      <div>
        <HOCAlipayButton {...config} />
      <br/>
        <HOCAlipayButton {...config} buttonTheme="gold" />
      <br/>
        <HOCWeChatButton {...config} buttonTheme="dark" theme="dark" />
      </div>
      <h3>Size: 'sm' 'md' 'lg'</h3>
      <div>
      <HOCAlipayButton {...config} buttonSize="sm" buttonTheme="light" />
      <br/>
      <HOCWeChatButton {...config} buttonSize="md" buttonTheme="gold"/>
      <br/>
      <HOCWeChatButton {...config} buttonSize="lg" buttonTheme="dark"  theme="dark"/>
    </div>
    </>
    );
  })

  .add('Alipay & WeChat & Custom Fields', () => {
    return (
      <>
        <HOCAlipayButton {...config} enableAmountField enablePhoneField />
        <HOCWeChatButton {...config} enableAmountField enablePhoneField />
      </>
    );
  })
  .add('Alipay & WeChat & Redirect', () => {
    return (
      <>
        <HOCAlipayButton {...config} redirect successUrl={'https://test.com/thankyou'} cancelUrl={'https://test.com/failed'} />
        <HOCWeChatButton {...config} redirect successUrl={'https://test.com/thankyou'} cancelUrl={'https://test.com/failed'} />
      </>
    );
  })
  .add('Alipay', () => {
    return <HOCAlipayButton {...config} />;
  })
  .add('Wechat', () => {
    return <HOCWeChatButton {...config} />;
  })
  .add('Google Pay', () => {
    let newConfig = {...config, country: 'US', label: 'Test', buttonHeight: 60 };
    return <PaymentRequestButton {...newConfig} />;
  });
