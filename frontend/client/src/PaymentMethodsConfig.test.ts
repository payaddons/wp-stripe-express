import { getSupportedPaymentMethods } from './PaymentMethodsConfig';

it('`getSupportedPaymentMethods` method should works', () => {
  expect(getSupportedPaymentMethods('USD')).toEqual([
    'ach_credit_transfer',
    'alipay',
    'card',
    'wechat',
  ]);
  expect(getSupportedPaymentMethods('usd')).toEqual([
    'ach_credit_transfer',
    'alipay',
    'card',
    'wechat',
  ]);
  expect(getSupportedPaymentMethods('eur')).toEqual([
    'alipay',
    'bancontact',
    'card',
    'eps',
    'ideal',
    'giropay',
    'multibanco',
    'sepa_debit',
    'sofort',
    'wechat',
  ]);
});
