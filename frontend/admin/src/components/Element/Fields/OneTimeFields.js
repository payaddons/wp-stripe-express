import * as Yup from 'yup';
import i18next from "i18next";
import cloneDeep from 'lodash/cloneDeep';
import getCommonFields from './CommonFields';

export default () => {
  const {
    Name,
    PriceID,
    ButtonLabel,
    Mode,
    Amount,
    Metadata,
    OneTimePaymentTypes,
    SubmitType,
    EnableAutomaticTaxField,
    EnablePromotionCodesField,
    EnableTermsOfServiceField,
    EnableUrlParamsField,
    TaxBehaviorField,
    ElementTheme,
    SuccessUrlField,
    CancelUrlField,
  } = getCommonFields();

  const OneTimePriceConfig = {
    defaultValues: {
      theme: '',
      item: {
        price: '',
        quantity: 1,
      },
      metadata: [],
      mode: 'payment', // | 'setup' | 'subscription',
      billingAddressCollection: true,//'required',
      shippingAddressCollection: true, // { allowedCountries: ['US', 'DE', 'GB'] },
      paymentMethodTypes: ['card'],
      automaticTax: false,
      allowPromotionCodes: false,
      allowTermsOfService: false,
      successUrl: window.wp_stripe_setting.home_url,
      cancelUrl: window.wp_stripe_setting.home_url,
      useUrlParams: false,
      // UI setting
      buttonLabel: '',
    },
    fields: [
      ElementTheme.field,
      OneTimePaymentTypes.field,
      { label: i18next.t('page.element.form.priceID.label'), type: 'text', name: 'item.price', required: true, placeholder: 'e.g. price_xxxxx' },
      { label: i18next.t('page.element.form.quantity.label'), type: 'number', name: 'item.quantity', required: true },
      SuccessUrlField.field,
      CancelUrlField.field,
      Mode.field,
      ButtonLabel.field,
      Metadata.field,
      { label: i18next.t('page.element.form.billing.address.label'), type: 'checkbox', name: 'billingAddressCollection' },
      { label: i18next.t('page.element.form.shipping.address.label'), type: 'checkbox', name: 'shippingAddressCollection' },
      EnableAutomaticTaxField.field,
      EnablePromotionCodesField.field,
      EnableTermsOfServiceField.field,
    ],
    validation: Yup.object().shape({
      ...ButtonLabel.validation,
      ...OneTimePaymentTypes.validation,
      ...SuccessUrlField.validation,
      ...CancelUrlField.validation,
      item: Yup.object().shape({
        ...PriceID.validation,
        quantity: Yup.number().min(1).required('Required'),
      }),
      ...Metadata.validation,
    })
  }

  const OneTimeCommonConfig = {
    defaultValues: {
      theme: '',
      item: {
        amount: 1,
        name: '',
        quantity: 1,
        description: '',
        images: [],
      },
      currency: '',
      metadata: [],
      mode: 'payment', // | 'setup' | 'subscription',
      billingAddressCollection: true,//'required',
      shippingAddressCollection: true, // { allowedCountries: ['US', 'DE', 'GB'] },
      submitType: 'auto', // | 'book' | 'donate' | 'pay',
      paymentMethodTypes: ['card'],
      automaticTax: false,
      taxBehavior: 'inclusive',
      allowPromotionCodes: false,
      allowTermsOfService: false,
      successUrl: window.wp_stripe_setting.home_url,
      cancelUrl: window.wp_stripe_setting.home_url,
      // UI setting
      buttonLabel: '',
      useUrlParams: false,
    },
    fields: [
      ElementTheme.field,
      OneTimePaymentTypes.field,
      { label: i18next.t('page.element.form.name.label'), type: 'text', name: 'item.name', required: true },
      { label: i18next.t('page.element.form.amount.label'), type: 'amount', name: 'item.amount', required: true },
      { label: i18next.t('page.element.form.quantity.label'), type: 'number', name: 'item.quantity', required: true },
      SuccessUrlField.field,
      CancelUrlField.field,
      SubmitType.field,
      ButtonLabel.field,
      { label: i18next.t('page.element.form.desc.label'), type: 'textarea', name: 'item.description' },
      { label: i18next.t('page.element.form.img.url.label'), type: 'inputarrayfield', name: 'item.images' },
      Metadata.field,
      { label: i18next.t('page.element.form.billing.address.label'), type: 'checkbox', name: 'billingAddressCollection' },
      { label: i18next.t('page.element.form.shipping.address.label'), type: 'checkbox', name: 'shippingAddressCollection' },
      EnableAutomaticTaxField.field,
      TaxBehaviorField.field,
      EnablePromotionCodesField.field,
      EnableTermsOfServiceField.field,
      EnableUrlParamsField.field,
      // Mode.field,
    ],
    validation: Yup.object().shape({
      ...ButtonLabel.validation,
      ...OneTimePaymentTypes.validation,
      item: Yup.object().shape({
        ...Name.validation,
        ...Amount.validation,
        quantity: Yup.number().min(1).required('Required'),
        images: Yup.array(Yup.string().required().url()).min(0)
      }),
      ...SuccessUrlField.validation,
      ...CancelUrlField.validation,
      ...Metadata.validation,
    })
  };
  const OneTimeInputConfig = cloneDeep(OneTimeCommonConfig);
  OneTimeInputConfig.fields = OneTimeInputConfig.fields.filter(f =>
    f.name !== 'item.amount' && f.name !== 'item.quantity');

  const OneTimeDonationConfig = cloneDeep(OneTimeInputConfig);
  
  const OneTimeButtonConfig = cloneDeep(OneTimeCommonConfig);
  OneTimeButtonConfig.fields = OneTimeButtonConfig.fields.filter(f => f.name !== 'item.quantity');
  
  
  const OneTimeCF7Config = cloneDeep(OneTimeButtonConfig);
  OneTimeCF7Config.fields = OneTimeCF7Config.fields.filter(f => !['buttonLabel', 'theme'].includes(f.name));
  
  const OneTimeLinkConfig = cloneDeep(OneTimeCF7Config);

  const OneTimeProductConfig = cloneDeep(OneTimeCommonConfig);
  OneTimeProductConfig.fields = OneTimeProductConfig.fields.filter(f => f.name !== 'item.quantity');

  return {
    OneTimeLinkConfig,
    OneTimeInputConfig,
    OneTimeButtonConfig,
    OneTimeDonationConfig,
    OneTimeProductConfig,
    OneTimeCF7Config,
    OneTimePriceConfig,
  }
}