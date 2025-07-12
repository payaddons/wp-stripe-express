interface StripeConfig {
  apikey: string;
  successUrl: string;
  cancelUrl: string;
  apiUrl: string; // This is used to handle necessary related APIs, excluded OneTimePaymentConfigClientOnly
}

interface OneTimePaymentBaseConfig {
  billingAddressCollection?: 'auto' | 'required';
  shippingAddressCollection?: { allowedCountries: string }; // ISO country code
  locale?: 'auto' | string;
  submitType?: 'auto' | 'book' | 'donate' | 'pay';
}

export interface OneTimePaymentConfigClientOnly {
  setting: {
    items:
      | { sku: string; quantity: number }[]
      | { plan: string; quantity: number };
  } & OneTimePaymentBaseConfig;
  stripe: {
    apikey: string;
    successUrl: string;
    cancelUrl: string;
  };
}

export interface OneTimePaymentConfig {
  setting: {
    payment_method_types: 'card' | 'ideal' | 'fpx';
    line_items?: {
      amount: number;
      currency: string;
      name: string;
      quantity: string;
      description?: string;
      images?: string[];
    };
    metadata?: { [key: string]: object };
    mode?: 'payment' | 'setup' | 'subscription';
  } & OneTimePaymentBaseConfig;
  stripe: StripeConfig;
}

export interface MultiPaymentsConfig {
  setting: {
    paymentMethods:
      | 'card'
      | 'wechat'
      | 'alipay'
      | 'sepa_debit'
      | 'ideal'
      | 'sofort'
      | 'ach_credit_transfer';
    amount: number;
    currency: string;
    owner?: boolean; // for create source only
    receipt_email?: boolean;
    shipping?: boolean; // for card only
    metadata?: { [key: string]: object };
  };
  stripe: StripeConfig;
}
export interface Price {
  id: string;
  currency: string;
  product: {
    id: string;
    name: string;
  };
  recurring: {
    interval: 'day' | 'week' | 'month' | 'year';
    interval_count: number;
    // usage_type: string,
  };
  type: 'one_time' | 'recurring';
  unit_amount: number;
  created: string;
}
