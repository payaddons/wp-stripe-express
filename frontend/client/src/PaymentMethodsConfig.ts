// Read the Stripe guide: https://stripe.com/payments/payment-methods-guide
const paymentMethods = {
  ach_credit_transfer: { // eslint-disable-line
    name: 'Bank Transfer',
    flow: 'receiver',
    countries: ['US'],
    currencies: ['usd'],
  },
  alipay: {
    name: 'Alipay',
    flow: 'redirect',
    countries: ['CN', 'HK', 'SG', 'JP'],
    currencies: ['aud', 'cad', 'eur', 'gbp', 'hkd', 'jpy', 'nzd', 'sgd', 'usd'],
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
    currencies: [],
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
  multibanco: {
    name: 'Multibanco',
    flow: 'receiver',
    countries: ['PT'],
    currencies: ['eur'],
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
  wechat: {
    name: 'WeChat',
    flow: 'none',
    countries: ['CN', 'HK', 'SG', 'JP'],
    currencies: ['aud', 'cad', 'eur', 'gbp', 'hkd', 'jpy', 'nzd', 'sgd', 'usd'],
  },
};

export const getSupportedPaymentMethods = (currency) => {
  return Object.keys(paymentMethods).reduce((pre, curr) => {
    const config = paymentMethods[curr];
    if (curr === 'card' || config.currencies.includes(currency.toLowerCase())) {
      pre = pre.concat(curr);
    }
    return pre;
  }, []);
};

// https://stripe.com/docs/api/checkout/sessions/create
export const checkOutSessionPaymentMethods = {
  mode: ['payment', 'setup', 'subscription'],
  payment_method_types: [
    'alipay',
    'card',
    'ideal',
    'fpx',
    'bacs_debit',
    'bancontact',
    'giropay',
    'p24',
    'eps',
    'sofort',
    'sepa_debit',
  ],
  submit_type: ['auto', 'pay', 'book', 'donate'],
};

export default paymentMethods;
