import { ELEMENT_CATEGORY, ELEMENT_TYPE } from './ElementConfig';
import loadOneTimeConfig from './Fields/OneTimeFields';
import loadRecurringConfig from './Fields/SubscriptionFields';
import loadDigitalPayConfig from './Fields/DigitalPayFields';
import loadFormConfig from './Fields/FormFields';
import loadPRBConfig from './Fields/PaymentRequestButtonFields';

export default () => {
  const OneTimeConfig = loadOneTimeConfig();
  const DigitalPayConfig = loadDigitalPayConfig();
  const RecurringConfig = loadRecurringConfig();
  const FormConfig = loadFormConfig();
  const PRBConfig = loadPRBConfig();
  

  const ElementConfig = {
    [ELEMENT_CATEGORY.ONE_TIME]: {
      [ELEMENT_TYPE.ONE_TIME_CF7_REDIRECT]: OneTimeConfig.OneTimeCF7Config,
      [ELEMENT_TYPE.ONE_TIME_LINK]: OneTimeConfig.OneTimeLinkConfig,
      [ELEMENT_TYPE.ONE_TIME_BUTTON]: OneTimeConfig.OneTimeButtonConfig,
      [ELEMENT_TYPE.ONE_TIME_DONATION]: OneTimeConfig.OneTimeDonationConfig,
      [ELEMENT_TYPE.ONE_TIME_INPUT]: OneTimeConfig.OneTimeInputConfig,
      [ELEMENT_TYPE.ONE_TIME_PRODUCT]: OneTimeConfig.OneTimeProductConfig,
    },
    [ELEMENT_CATEGORY.RECURRING]: {
      [ELEMENT_TYPE.CHECKOUT_RECURING_LINK]: RecurringConfig.SingleLinkSubscriptionConfig,
      [ELEMENT_TYPE.CHECKOUT_RECURING_BUTTON]: RecurringConfig.SingleSubscriptionConfig,
      [ELEMENT_TYPE.CHECKOUT_RECURING_LIST]: RecurringConfig.MultiSubscriptionConfig,
    },
    [ELEMENT_CATEGORY.CHECKOUT_FORM]: {
      [ELEMENT_TYPE.CHECKOUT_FORM]: FormConfig.Form,
      [ELEMENT_TYPE.CHECKOUT_STRIPE_FORM]: FormConfig.StripePaymentForm,
      [ELEMENT_TYPE.CHECKOUT_PLAID_FORM]: FormConfig.PlaidForm,
      [ELEMENT_TYPE.CHECKOUT_SIMPLE_FORM]: FormConfig.Card_Form,
    },
    [ELEMENT_CATEGORY.DIGITAL_WALLET]: {
      [ELEMENT_TYPE.DIGITAL_ALIPAY]: DigitalPayConfig.DigitalPayConfig,
      [ELEMENT_TYPE.DIGITAL_WECHAT]: DigitalPayConfig.DigitalPayConfig,
      [ELEMENT_TYPE.DIGITAL_PRB]: PRBConfig.PaymentRequestButton,
    },
  };

  return ElementConfig;
}