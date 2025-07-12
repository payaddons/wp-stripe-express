import React from 'react';
import ReactDOM from 'react-dom';
import '../i18n';

import CheckoutForm from '../containers/CheckoutForm';
import CheckoutCardForm from '../containers/CheckoutCardForm';
import PaymentElementForm from '../containers/PaymentElementForm';
import CheckoutFormModal from '../containers/CheckoutFormModal';
import PlaidLinkForm from '../containers/PlaidLink';
import CheckoutPage from '../containers/CheckoutPage';
import { AlipayButton, WeChatButton } from '../containers/DigitalPayment';
import PaymentRequestButton from '../containers/PaymentRequestButton';

const widgetFactory = (Component) => {
  return class {
    config: any
    el: Element

    constructor(config) {
      this.config = config;
    }

    render(el) {
      this.el = el;
      ReactDOM.render(
        <Component
          {...this.config} />,
        el,
      );
    }

    unmount() {
      ReactDOM.unmountComponentAtNode(this.el);
    }
  };
}

export default {
  CheckoutPage: widgetFactory(CheckoutPage),
  CheckoutForm: widgetFactory(CheckoutForm),
  PaymentElementForm: widgetFactory(PaymentElementForm),
  PlaidLinkForm: widgetFactory(PlaidLinkForm),
  CheckoutCardForm: widgetFactory(CheckoutCardForm),
  CheckoutFormModal: widgetFactory(CheckoutFormModal),
  AlipayButton: widgetFactory(AlipayButton),
  WeChatButton: widgetFactory(WeChatButton),
  PaymentRequestButton: widgetFactory(PaymentRequestButton),
};
