import { post, get } from './apiCall';

interface Session {
  paymentMethodTypes?: string[];
  item: {
    amount: number;
    currency: string;
    name: string;
    quantity: number;
    description?: string;
    images?: string[];
  };
  metadata?: { [key: string]: object };
  mode?: 'payment' | 'setup' | 'subscription';
  // common part
  locale?: 'auto' | string;
  billingAddressCollection?: 'auto' | 'required';
  shippingAddressCollection?: { allowedCountries: string };
  submitType?: 'auto' | 'book' | 'donate' | 'pay';
  successUrl: string;
  cancelUrl: string;
}

interface PaymentIntent {
  name?: string;
  email?: string;
  amount: number;
  currency: string;
  paymentMethodTypes?: string[];
  automaticPaymentMethods?: boolean;
  metadata?: { [key: string]: object };
}

interface PlaidPay {
  publicToken: string;
  accountId: string;
  email: string;
  amount: number | string;
  name?: string;
  phone?: string;
  desc?: string;
  metadata?: { [key: string]: object };
}

const ServiceAPI = {
  CreatePlaidLinkToken: 'plaid/plaid-link-token',
  ProcessPlaidLink: 'plaid/process-plaid-link',
  CheckoutSession: 'checkout-session',
  PaymentIntent: 'payment-intent',
  Source: 'source',
};

class StripeService {
  baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async createSession(session: Session): Promise<{ sessionId: string }> {
    const url = `${this.baseUrl}/${ServiceAPI.CheckoutSession}`;
    return await post(url, session);
  }

  async getSource(id: string): Promise<any> {
    const url = `${this.baseUrl}/${ServiceAPI.Source}/${id}`;
    return await get(url);
  }

  async getPaymentIntentStatus(id: string): Promise<any> {
    const url = `${this.baseUrl}/${ServiceAPI.PaymentIntent}/${id}/status`;
    return await get(url);
  }

  async createPaymentIntent(
    paymentIntent: PaymentIntent
  ): Promise<{ clientSecret: string; id: string }> {
    const url = `${this.baseUrl}/${ServiceAPI.PaymentIntent}`;
    return await post(url, paymentIntent);
  }

  async updatePaymentIntent(
    id: string,
    paymentIntent: PaymentIntent
  ): Promise<{ clientSecret: string; id: string }> {
    const url = `${this.baseUrl}/${ServiceAPI.PaymentIntent}/${id}`;
    return await post(url, paymentIntent);
  }

  async createPlaidLinkToken() {
    const url = `${this.baseUrl}/${ServiceAPI.CreatePlaidLinkToken}`;
    return await post(url, null);
  }

  async processPlaidLink(payment: PlaidPay) {
    const url = `${this.baseUrl}/${ServiceAPI.ProcessPlaidLink}`;
    return await post(url, payment);
  }
}

export default StripeService;
