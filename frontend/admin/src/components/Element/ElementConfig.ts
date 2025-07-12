import { ROLE } from '../../consts/Enum';
import { allowAccess } from '../../utils/permission';

export enum ELEMENT_CATEGORY {
  ONE_TIME = 'ONE_TIME',
  RECURRING = 'RECURRING',
  DIGITAL_WALLET = 'DIGITAL_WALLET',
  CHECKOUT_FORM = 'CHECKOUT_FORM',
}

export enum ELEMENT_TYPE {
  ONE_TIME_CF7_REDIRECT = 'ONE_TIME_CF7_REDIRECT',
  ONE_TIME_BUTTON = 'ONE_TIME_BUTTON',
  ONE_TIME_DONATION = 'ONE_TIME_DONATION',
  ONE_TIME_PRODUCT = 'ONE_TIME_PRODUCT',
  ONE_TIME_INPUT = 'ONE_TIME_INPUT',
  ONE_TIME_LINK = 'ONE_TIME_LINK',
  DIGITAL_ALIPAY = 'DIGITAL_ALIPAY',
  DIGITAL_WECHAT = 'DIGITAL_WECHAT',
  DIGITAL_PRB = 'DIGITAL_PRB',
  CHECKOUT_SIMPLE_FORM = 'SIMPLE_FORM',
  CHECKOUT_STRIPE_FORM = 'PAYMENT_ELEMENT_FORM',
  CHECKOUT_FORM = 'FORM',
  CHECKOUT_PLAID_FORM = 'PLAID_FORM',
  CHECKOUT_RECURING_LINK = 'CHECKOUT_RECURRING_LINK',
  CHECKOUT_RECURING_BUTTON = 'CHECKOUT_RECURRING_BUTTON',
  CHECKOUT_RECURING_LIST = 'CHECKOUT_RECURRING_LIST',
}

let paymentElements = [{
  name: ELEMENT_CATEGORY.ONE_TIME,
  label: 'One-Time Pay',
  elements: [
    { 
      name: ELEMENT_TYPE.ONE_TIME_BUTTON,
      label: 'Button',
      icon: 'button',
    },
    { 
      name: ELEMENT_TYPE.ONE_TIME_CF7_REDIRECT,
      label: 'CF7 Redirect',
      icon: 'cf7',
    },
    { 
      name: ELEMENT_TYPE.ONE_TIME_DONATION,
      label: 'Donation',
      icon: 'donation',
    },
    { 
      name: ELEMENT_TYPE.ONE_TIME_INPUT,
      label: 'Input',
      icon: 'input',
    },
    { 
      name: ELEMENT_TYPE.ONE_TIME_PRODUCT,
      label: 'Product',
      icon: 'product',
    },
  ]
}];

// eslint-disable-next-line no-undef
if (__IS_PREMIUM__) {
  if (allowAccess(ROLE.PERSONAL)) {
    paymentElements[0].elements.unshift(
      { 
        name: ELEMENT_TYPE.ONE_TIME_LINK,
        label: 'Link',
        icon: 'link',
    });
    paymentElements.push({
        name: ELEMENT_CATEGORY.RECURRING,
        label: 'Subscribe Pay',
        elements: [
          { 
            name: ELEMENT_TYPE.CHECKOUT_RECURING_LINK,
            label: 'Subscription Link',
            icon: 'sublink',
          },
          { 
            name: ELEMENT_TYPE.CHECKOUT_RECURING_BUTTON,
            label: 'Subscription Button',
            icon: 'subbutton',
          },
          { 
            name: ELEMENT_TYPE.CHECKOUT_RECURING_LIST,
            label: 'Subscription List',
            icon: 'sublist',
          }
        ]
      }
    );
    paymentElements.push({
      name: ELEMENT_CATEGORY.DIGITAL_WALLET,
      label: 'Digital Wallet',
      elements: [
        {
          name: ELEMENT_TYPE.DIGITAL_ALIPAY,
          label: 'Alipay',
          icon: 'alipay',
        },
        {
          name: ELEMENT_TYPE.DIGITAL_WECHAT,
          label: 'WeChat Pay',
          icon: 'wechat'
        },
        {
          name: ELEMENT_TYPE.DIGITAL_PRB,
          label: 'PRB Pay',
          icon: "prb"
        },
      ]
    });
  }
  if (allowAccess(ROLE.PERFESSIONAL)) {
      paymentElements.push({
      name: ELEMENT_CATEGORY.CHECKOUT_FORM,
      label: 'Form',
      elements: [
        // {
        //   name: ELEMENT_TYPE.CHECKOUT_SIMPLE_FORM,
        //   label: 'Simple Form',
        // },
        {
          name: ELEMENT_TYPE.CHECKOUT_STRIPE_FORM,
          label: 'Stripe Payment Form',
          icon: 'stripeform',
        },
        {
          name: ELEMENT_TYPE.CHECKOUT_FORM,
          label: 'Form',
          icon: 'form',
        },
        {
          name: ELEMENT_TYPE.CHECKOUT_PLAID_FORM,
          label: 'ACH & Plaid Link',
          icon: 'ach',
        },
      ]
    });
  }
}

const plainElements = paymentElements.reduce((pre, curr) => {
  if(curr?.elements) {
    curr.elements.map(e => {
      pre[e.name] = e;
      pre[e.name].parent = curr;
    });
  }
  return pre;
}, {});

export const getCategoryByElementName = (elementName) => {
  const category = plainElements[elementName]?.parent;
  return category && category.name || '';
}

export const getElement = (elementName) => {
  return plainElements[elementName] || {};
}

export const getElementLabel = (elementName) => {
  const categoryLabel = plainElements[elementName]?.parent.label || 'unknown';
  const elementLabel = plainElements[elementName]?.label || 'unknown';
  return `${elementLabel} (${categoryLabel})`;
}

export const getElements = (category) => paymentElements.find(p => p.name === category).elements;

export default paymentElements;