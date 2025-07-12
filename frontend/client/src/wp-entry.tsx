import React from 'react';
import ReactDOM from 'react-dom';
import replaceConfigByUrl from './utils/replaceConfigByUrl';
import EventEmitter from './utils/EventEmitter';
import {
  CheckoutForm,
  CheckoutCardForm,
  PaymentElementForm,
  PlaidLinkForm,
  CheckoutPage,
  AlipayButton,
  WeChatButton,
  PaymentRequestButton,
  ContactForm7Addon,
} from '.';
import Type from './consts/ElementTypes';

function getConfig(id) {
  const config: any = window[id];
  const paymentConfig = JSON.parse(config.paymentConfig);
  const language =
    config.language === 'auto' || !config.language
      ? navigator.language
      : config.language;
  const result = {
    paymentConfig: Object.assign(
      {
        apiKey: config.apiKey,
        baseUrl: config.baseUrl,
        currency: config.currency,
        successUrl: config.successUrl || config.homeUrl,
        cancelUrl: config.cancelUrl || config.homeUrl,
        theme: config.theme || '',
        language,
      },
      paymentConfig
    ),
    uiConfig: config.uiConfig ? JSON.parse(config.uiConfig) : {},
  };
  return result;
}

function getComponent(type) {
  switch (type) {
    case Type.FORM:
      return CheckoutForm;
    case Type.SIMPLE_FORM:
      return CheckoutCardForm;
    case Type.PAYMENT_ELEMENT_FORM:
      return PaymentElementForm;
    case Type.PLAID_FORM:
      return PlaidLinkForm;
    case Type.DIGITAL_ALIPAY:
      return AlipayButton;
    case Type.DIGITAL_WECHAT:
      return WeChatButton;
    case Type.DIGITAL_PRB:
      return PaymentRequestButton;
    case Type.CF7_REDIRECT:
      return ContactForm7Addon;
    default:
      return CheckoutPage;
  }
}

function renderComponent(ele, Component, { paymentConfig, uiConfig }, type) {
  const props = Object.assign({}, paymentConfig, { type }, { uiConfig });
  if (paymentConfig.useUrlParams) {
    replaceConfigByUrl(props);
  }
  ReactDOM.render(<Component {...props} />, ele);
}

function renderAllElements() {
  const shortcodeContainers = document.querySelectorAll(
    '.wp-stripe-express-shortcode'
  );

  for (let i = 0; i < shortcodeContainers.length; ++i) {
    const objectId = shortcodeContainers[i].getAttribute('data-id');
    const type = shortcodeContainers[i].getAttribute('data-type');
    const config = getConfig(objectId);
    const Component = getComponent(type);
    renderComponent(shortcodeContainers[i], Component, config, type);
  }
}

function initStripeExpress() {
  window.wp_stripe_express = new EventEmitter();
  renderAllElements();
}

document.addEventListener('DOMContentLoaded', initStripeExpress);
