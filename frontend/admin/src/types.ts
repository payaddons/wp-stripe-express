
export enum PlaidEnv {
  SANDBOX = 'sandbox',
  DEVELOPMENT = 'development',
  PRODUCTION = 'production',
}
export interface ISetting {
  mode?: string,
  testKey?: string,
  testSecret?: string,
  liveKey?: string,
  liveSecret?: string,
  currency?: string,
  successUrl?: string,
  cancelUrl?: string,
  webhook?: string,
  webhookSecret?: string,
  debug?: boolean,
  keepData?: boolean,
  language?: string,
}
export interface IPlaidSetting {
  env: PlaidEnv,
  clientID: string,
  secret: string,
}

export interface IElement {
  id?: string,
  type: string,
  uiConfig?: string,
  paymentConfig: string,
  createdAt?: string,
}

export interface IPayment {
  id: string,
  amount: number,
  currency: string,
  status: string,
  description: string,
  customer: object,
  created: string,
}

export interface IPrice {
  id: string,
  currency: string,
  product: {
    id: string,
    name: string,
  },
  recurring: {
    interval: 'day' | 'week' | 'month' | 'year',
    interval_count: number,
    // usage_type: string,
  },
  type: 'one_time' | 'recurring',
  unit_amount: number,
  created: string,
}