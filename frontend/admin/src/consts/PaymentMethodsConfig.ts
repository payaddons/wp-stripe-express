import { isPremium } from '../utils/permission';

// List of relevant countries for the payment methods supported in this demo.
// Read the Stripe guide: https://stripe.com/payments/payment-methods-guide
const paymentMethods = {
  alipay: {
    name: 'Alipay',
    flow: 'redirect',
    countries: ['CN', 'HK', 'SG', 'JP'],
    currencies: ['aud', 'cny', 'cad', 'eur', 'gbp', 'hkd', 'jpy', 'nzd', 'sgd', 'usd'],
  },
  bancontact: {
    name: 'Bancontact',
    flow: 'redirect',
    countries: ['BE'],
    currencies: ['eur'],
  },
  card: {
    name: 'Card',
    flow: 'none',
  },
  eps: {
    name: 'EPS',
    flow: 'redirect',
    countries: ['AT'],
    currencies: ['eur'],
  },
  ideal: {
    name: 'iDEAL',
    flow: 'redirect',
    countries: ['NL'],
    currencies: ['eur'],
  },
  giropay: {
    name: 'Giropay',
    flow: 'redirect',
    countries: ['DE'],
    currencies: ['eur'],
  },
  fpx: {
    name: 'FPX',
    flow: 'redirect',
    countries: ['MY'],
    currencies: ['myr'],
  },
  sepa_debit: { // eslint-disable-line
    name: 'SEPA Direct Debit',
    flow: 'none',
    countries: [
      'FR',
      'DE',
      'ES',
      'BE',
      'NL',
      'LU',
      'IT',
      'PT',
      'AT',
      'IE',
      'FI',
    ],
    currencies: ['eur'],
  },
  sofort: {
    name: 'SOFORT',
    flow: 'redirect',
    countries: ['DE', 'AT'],
    currencies: ['eur'],
  },
  wechat_pay: {
    name: 'WeChat',
    flow: 'none',
    countries: ['CN', 'HK', 'SG', 'JP'],
    currencies: ['cny', 'aud', 'cad', 'eur', 'gbp', 'hkd', 'jpy', 'nzd', 'sgd', 'usd'],
  },
  us_bank_account: {
    name: 'US Bank Account',
    flow: 'none', 
    countries: ['US'],
    currencies: ['usd'],
  },
  affirm: {
    name: 'Affirm',
    flow: 'none', 
    countries: ['US'],
    currencies: ['usd'],
  },
  klarna: {
    name: 'Klarna',
    flow: 'none', 
    countries: [
      'FR',
      'DE',
      'ES',
      'BE',
      'NL',
      'LU',
      'IT',
      'PT',
      'AT',
      'IE',
      'FI',
      'US'
    ],
    currencies: ['usd', 'eur', 'gbp'],
  },
  afterpay_clearpay: {
    name: 'Afterpay/Clearpay',
    flow: 'none', 
    countries: [
      'FR',
      'DE',
      'ES',
      'BE',
      'NL',
      'LU',
      'IT',
      'PT',
      'AT',
      'IE',
      'FI',
      'US'
    ],
    currencies: ['usd', 'eur', 'gbp', 'cad'],
  }
};

export const CheckoutFormPaymentMethods = Object.keys(paymentMethods);

// https://stripe.com/docs/api/checkout/sessions/create
export const CheckOutSessionPaymentMethods = {
  mode: ['payment', 'setup', 'subscription'],
  payment_method_types: [
    'card',
    'alipay',
    'wechat_pay',
    'ideal',
    'fpx',
    'bacs_debit',
    'bancontact',
    'giropay',
    'p24',
    'eps',
    'sofort',
    'sepa_debit',
    'us_bank_account',
    'affirm',
    'klarna',
    'afterpay_clearpay' 
  ],
  submit_type: ['auto', 'pay', 'book', 'donate'],
};

const getSupportedPaymentMethods = (currency = '', methodTypes = []) => {
  let avaiableMethods = methodTypes.filter(method => {
    return method === 'card' || (paymentMethods[method] && paymentMethods[method].currencies.includes(currency.toLowerCase()));
  });
  if(!isPremium()) {
    avaiableMethods = avaiableMethods.filter(method => ![
      'alipay', 'wechat', 'wechat_pay', 'us_bank_account', 'klarna', 'afterpay_clearpay'
    ].includes(method))
  }

  return avaiableMethods.map(method => {
    return {
      label: paymentMethods[method].name,
      value: method
    }
  })
}

export const checkoutSessionMethods = (currency) => getSupportedPaymentMethods(currency, CheckOutSessionPaymentMethods.payment_method_types);

export const checkoutFormMethods = (currency) => getSupportedPaymentMethods(currency, CheckoutFormPaymentMethods);

export default paymentMethods;
