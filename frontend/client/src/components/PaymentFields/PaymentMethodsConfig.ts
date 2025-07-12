import { getI18n } from '../../i18n/I18nSource';
import PAYMENMETHODS from '../../consts/PaymentMethodsEnum';

export const getMethods = () => [
  {
    type: PAYMENMETHODS.CARD,
    label: getI18n()('form.checkout.method.card'),
  },
  {
    type: PAYMENMETHODS.ALIPAY,
    label: getI18n()('form.checkout.method.alipay'),
  },
  {
    type: PAYMENMETHODS.WECHATPAY,
    label: getI18n()('form.checkout.method.wechat'),
  },
  {
    type: PAYMENMETHODS.IBAN,
    label: getI18n()('form.checkout.method.iban'),
  },
  {
    type: PAYMENMETHODS.IDEAL,
    label: getI18n()('form.checkout.method.ideal'),
  },
];
