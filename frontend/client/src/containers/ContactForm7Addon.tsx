import React, { useEffect, useRef } from 'react';
import InjectStripe from './injectStripe';

declare global {
  interface Window {
    wpcf7?: any;
    $?: any;
  }
}

export default InjectStripe(
  ({
    service,
    stripe,
    currency,
    item,
    metadata,
    uiConfig = {},
    ...rest
  }: any) => {
    const ref = useRef(null);
    const startLoading = (form) => {
      const loaderEl = form.querySelector('.ajax-loader');
      loaderEl && loaderEl.classList.add('is-active');
    };
    const stopLoading = (form) => {
      const loaderEl = form.querySelector('.ajax-loader');
      loaderEl && loaderEl.classList.remove('is-active');
    };
    const processPayment = async (cf7Form, formData = {}) => {
      setTimeout(() => {
        startLoading(cf7Form);
      });
      if (!stripe) {
        console.error('Form submitted before Stripe.js loaded.');
        return;
      }
      const { automaticTax, taxBehavior = 'inclusive' } = rest;

      let { quantity = 1, amount } = item;
      const { name, description, images = [] } = item;

      // try to get custom value from cf7 fields
      if (uiConfig) {
        quantity = parseInt(
          formData[uiConfig.quantityField] || uiConfig.quantity || quantity
        );
        amount = parseFloat(
          formData[uiConfig.amountField] || uiConfig.amount || amount
        );
      }

      const session = {
        item: {
          quantity,
          price_data: {
            currency,
            unit_amount: Math.round(amount * 100),
            product_data: {
              name,
            },
          },
        },
        metadata: { ...metadata, ...formData },
        ...rest,
      };
      if (images.length > 0) {
        session.item.price_data.product_data.images = images;
      }
      if (description) {
        session.item.price_data.product_data.description = description;
      }
      if (automaticTax) {
        session.item.price_data.tax_behavior = taxBehavior;
      }
      try {
        (window as any).wp_stripe_express?.emit(
          'before-session-created',
          session
        );
        const { sessionId } = await service.createSession(session);
        const { error: err } = await stripe.redirectToCheckout({ sessionId });

        stopLoading(cf7Form);
        if (err) {
          console.log(err);
        }
      } catch (e) {
        stopLoading(cf7Form);
        window.wpcf7.setStatus(cf7Form, 'invalid');
        window.wpcf7.notValidTip(cf7Form, e);
      }
    };
    useEffect(() => {
      const form = ref.current.closest('form');
      form?.parentNode?.addEventListener('wpcf7mailsent', function (e) {
        const formData = {} as any;
        const inputs = e.detail.inputs || [];
        for (let i = 0; i < inputs.length; i++) {
          formData[inputs[i].name] = inputs[i].value;
        }
        formData.contactFormId = e.detail.contactFormId;
        processPayment(form, formData);
      });
    }, [stripe]);
    return (
      <label
        id={uiConfig.idAttr || 'cf7-stripe-express'}
        className={uiConfig.classAttr || ''}
        ref={ref}
      >
        {!window.wpcf7 ? 'no cf7 detected!' : ''}
      </label>
    );
  }
);
