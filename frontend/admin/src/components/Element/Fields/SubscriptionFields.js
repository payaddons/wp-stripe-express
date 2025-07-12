import * as Yup from 'yup';
import i18next from "i18next";
import cloneDeep from 'lodash/cloneDeep';
import getCommonFields from './CommonFields';

export default () => {
  const {
    Price,
    PriceList,
    ButtonLabel,
    Metadata,
    OneTimePaymentTypes,
    EnableAutomaticTaxField,
    EnablePromotionCodesField,
    EnableTermsOfServiceField,
    SuccessUrlField,
    CancelUrlField,
    ElementTheme,
  } = getCommonFields();

  const RecuringCommonConfig = {
    defaultValues: {
      theme: '',
      item: {
        price: '',
        quantity: 1
      },
      metadata: [],
      mode: 'subscription',
      paymentMethodTypes: ['card'],
      billingAddressCollection: true,//'required',
      shippingAddressCollection: true, // { allowedCountries: ['US', 'DE', 'GB'] },
      automaticTax: false,
      allowPromotionCodes: false,
      allowTermsOfService: false,
      successUrl: window.wp_stripe_setting.home_url,
      cancelUrl: window.wp_stripe_setting.home_url,
      // UI setting
      buttonLabel: '',
    },
    fields: [
      ElementTheme.field,
      OneTimePaymentTypes.field,
      { label: i18next.t('page.element.form.price.label'), type: 'priceselector', name: 'item.price', required: true},
      ButtonLabel.field,
      SuccessUrlField.field,
      CancelUrlField.field,
      Metadata.field,
      { label: i18next.t('page.element.form.billing.address.label'), type: 'checkbox', name: 'billingAddressCollection' },
      { label: i18next.t('page.element.form.shipping.address.label'), type: 'checkbox', name: 'shippingAddressCollection' },
      EnableAutomaticTaxField.field,
      EnablePromotionCodesField.field,
      EnableTermsOfServiceField.field,
      // Mode.field,
    ],
    validation: Yup.object().shape({
      ...ButtonLabel.validation,
      item: Yup.object().shape({
        ...Price.validation,
      }),
      ...Metadata.validation,
    })
  };

  const SingleSubscriptionConfig = cloneDeep(RecuringCommonConfig);
  const SingleLinkSubscriptionConfig = cloneDeep(RecuringCommonConfig);
  SingleLinkSubscriptionConfig.fields = SingleLinkSubscriptionConfig.fields.filter(f => f.name !== 'buttonLabel');

  const MultiSubscriptionConfig = cloneDeep(RecuringCommonConfig);
  MultiSubscriptionConfig.defaultValues.prices = [ ''];
  MultiSubscriptionConfig.fields = MultiSubscriptionConfig.fields.filter(f => f.type !== 'priceselector')
  MultiSubscriptionConfig.fields.splice(1, 0, PriceList.field);
  MultiSubscriptionConfig.validation = Yup.object().shape({
    ...ButtonLabel.validation,
    ...PriceList.validation,
    ...Metadata.validation,
  });

  return {
    SingleLinkSubscriptionConfig,
    SingleSubscriptionConfig,
    MultiSubscriptionConfig
  }
}