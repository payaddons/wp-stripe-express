import * as Yup from 'yup';
import i18next from "i18next";
import {
  checkoutSessionMethods,
  checkoutFormMethods
} from '../../../consts/PaymentMethodsConfig';

export default () => {

  const Name = {
    field: { label: i18next.t('page.element.form.name.label'), type: 'text', name: 'name', required: true },
    validation: { name: Yup.string().required().max(100) }
  };
  const PriceID = {
    field: { label: i18next.t('page.element.form.price.label'), type: 'text', name: 'price', required: true, placeholder: 'e.g. price_xxxxx' },
    validation: { price: Yup.string().matches(/^price_.*/).required().max(100) }
  };
  const Price = {
    field: { label: i18next.t('page.element.form.price.label'), type: 'priceselector', name: 'price', required: true, placeholder: 'e.g. price_xxxxx' },
    validation: { price: Yup.string().required().max(100) }
  };
  const PriceList = {
    field: { label: i18next.t('page.element.form.price.list.label'), type: 'inputarrayfield', field: 'priceselector', name: 'prices', required: true, placeholder: 'e.g. price_xxxxx' },
    validation: { prices: Yup.array(Yup.string().required()).min(1).required() }
  };
  const ButtonLabel = {
    field: { label: i18next.t('page.element.form.custom.button.label'), type: 'text', name: 'buttonLabel', placeholder: i18next.t('page.element.form.custom.button.placeholder'), required: false },
    validation: { buttonLabel: Yup.string().max(100) }
  };
  const Amount = {
    field: { label: i18next.t('page.element.form.amount.label'), type: 'amount', name: 'amount', required: true },
    validation: { amount: Yup.number().required().min(0).max(99999) }
  };
  const Methods = {
    field: {
      label: i18next.t('page.element.form.methods.label'), type: 'checkboxgroup', name: 'methods', required: true, dataFunc: ({currency}) => {
        return checkoutFormMethods(currency);
      }
    },
    validation: { methods: Yup.array().required() }
  };
  const RedirectAfterPay = {
    field: { label: 'Redirect after pay', type: 'checkbox', name: 'redirect' },
    validation: { redirection: Yup.bool() }
  };
  const EnableAmountField = {
    field: { label: 'Enable custom amount', type: 'checkbox', name: 'enableAmountField' },
    validation: { enableAmountField: Yup.bool() }
  };
  const EnableAutomaticTaxField = {
    field: { label: 'Enable automatic tax', type: 'checkbox', name: 'automaticTax', tooltip: i18next.t('page.element.form.automatic.tax.tip') },
    validation: { enableAutomaticTaxField: Yup.bool() }
  };
  const EnablePromotionCodesField = {
    field: { label: 'Enable promotion codes', type: 'checkbox', name: 'allowPromotionCodes', tooltip: i18next.t('page.element.form.promotion.tip') },
    validation: { allowPromotionCodes: Yup.bool() }
  };
  const EnableTermsOfServiceField = {
    field: { label: 'Enable terms of service', type: 'checkbox', name: 'allowTermsOfService', tooltip: i18next.t('page.element.form.termsofservice.tip') },
    validation: { allowTermsOfService: Yup.bool() }
  };
  const TaxBehaviorField = {
    field: {
      label: 'Tax Behaviors', type: 'select', name: 'taxBehavior', data: [
        { label: 'Inclusive (Default)', value: 'inclusive' },
        { label: 'Exclusive', value: 'exclusive' },
      ], tooltip: i18next.t('page.element.form.automatic.tax.behavior.tip')
    },
    validation: { buttonTheme: Yup.array() }
  };
  const EnablePhoneField = {
    field: { label: 'Enable phone field', type: 'checkbox', name: 'enablePhoneField' },
    validation: { enablePhoneField: Yup.bool() }
  };
  const Metadata = {
    field: { label: i18next.t('page.element.form.metadata.label'), type: 'metadataarrayfield', name: 'metadata' },
    validation: { metadata: Yup.array(Yup.object().shape({
      key: Yup.string().required(),
      value: Yup.string().required(),
    })).min(0) }
  };
  const OneTimePaymentTypes = {
    field: {
      label: i18next.t('page.element.form.methods.label'), type: 'checkboxgroup', name: 'paymentMethodTypes', required: true, dataFunc: ({currency}) => {
        return checkoutSessionMethods(currency);
      }
    },
    validation: { paymentMethodTypes: Yup.array().required() }
  };
  const Mode = {
    field: {
      label: 'Mode', type: 'select', name: 'mode', required: true, data: [
        { label: 'payment', value: 'payment' },
        { label: 'setup', value: 'setup' },
        { label: 'subscription', value: 'subscription' },
      ]
    },
    validation: { mode: Yup.array().required() }
  };

  const ButtonTheme = {
    field: {
      label: 'Button theme', type: 'select', name: 'buttonTheme', data: [
        { label: 'light(default)', value: 'light' },
        { label: 'dark', value: 'dark' },
        { label: 'gold', value: 'gold' },
      ]
    },
    validation: { buttonTheme: Yup.array() }
  };
  const ButtonSize = {
    field: {
      label: 'Button size', type: 'select', name: 'buttonSize', data: [
        { label: 'small', value: 'sm' },
        { label: 'medium(default)', value: 'md' },
        { label: 'large', value: 'lg' },
      ]
    }
  };
  const SubmitType = {
    field: {
      label: 'Submit Type', type: 'select', name: 'submitType', data: [
        { label: 'auto', value: 'auto' },
        { label: 'book', value: 'book' },
        { label: 'donate', value: 'donate' },
        { label: 'pay', value: 'pay' },
      ]
    },
    validation: { submitType: Yup.string() }
  };
  const StripeFormTheme = {
    field: {
      label: 'Form theme', type: 'select', name: 'stripeTheme', data: [
        { label: 'Default', value: 'stripe' },
        { label: 'Night', value: 'night' },
        { label: 'Flat', value: 'flat' },
      ]
    },
    validation: { theme: Yup.string() }
  };
  const ElementTheme = {
    field: { label: 'UI Theme', type: 'theme', name: 'theme' },
    validation: { theme: Yup.string() }
  };
  const StripeFormAutoPaymentMethods = {
    field: { label: 'Auto-detect the payment methods', type: 'checkbox', name: 'automaticPaymentMethods' },
    validation: { automaticPaymentMethods: Yup.bool() }
  };
  const EnableUrlParamsField = {
    field: { label: 'Enable Url Params', type: 'checkbox', name: 'useUrlParams', tooltip: i18next.t('page.element.form.use.url.tip') },
    validation: { useUrlParams: Yup.bool() }
  };
  const SuccessUrlField = {
    field: { label: 'Success Redirect Page', type: 'url', name: 'successUrl', tooltip: i18next.t('page.setting.form.success.url.tooltip'), required: true },
    validation: { successUrl: Yup.string().required() }
  };
  const CancelUrlField = {
    field: { label: 'Cancel Redirect Page', type: 'url', name: 'cancelUrl', tooltip: i18next.t('page.setting.form.cancel.url.tooltip'), required: true },
    validation: { cancelUrl: Yup.string().required() }
  };

  return {
    Name,
    Price,
    PriceID,
    PriceList,
    ButtonLabel,
    Amount,
    Methods,
    RedirectAfterPay,
    EnableAmountField,
    EnablePhoneField,
    EnableAutomaticTaxField,
    TaxBehaviorField,
    EnablePromotionCodesField,
    EnableTermsOfServiceField,
    EnableUrlParamsField,
    Metadata,
    OneTimePaymentTypes,
    Mode,
    ButtonTheme,
    ButtonSize,
    SubmitType,
    ElementTheme,
    StripeFormTheme,
    StripeFormAutoPaymentMethods,
    SuccessUrlField,
    CancelUrlField,
  }
}