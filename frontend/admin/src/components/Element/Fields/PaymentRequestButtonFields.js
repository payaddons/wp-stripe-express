import * as Yup from 'yup';
import i18next from "i18next";
import getCommonFields from './CommonFields';
import Countries from '../../../consts/Countries';

export default () => {
  const {
    Amount,
    Metadata,
    RedirectAfterPay,
    EnableUrlParamsField,
  } = getCommonFields();

  const PaymentRequestButton = {
    defaultValues: {
      amount: 1,
      label: 'Total',
      country: 'US',
      buttonType: 'default',
      buttonTheme: 'dark',
      buttonHeight: 40,
      metadata: [],
      redirect: false,
    },
    fields: [
      Amount.field,
      { label: i18next.t('page.element.form.pay.request.button.country.label'), type: 'select', name: 'country', required: true, data: Countries.map(c => ({
        label: c.label,
        value: c.code,
      })) },
      { label: i18next.t('page.element.form.pay.request.button.desc.label'), type: 'text', name: 'label', required: true },
      { label: i18next.t('page.element.form.pay.request.button.type.label'), type: 'select', name: 'buttonType', data: [
        { label: 'default', value: 'default' },
        { label: 'book', value: 'book' },
        { label: 'buy', value: 'buy' },
        { label: 'donate', value: 'donate' },
      ] },
      { label: i18next.t('page.element.form.pay.request.button.theme.label'), type: 'select', name: 'buttonTheme', data: [
        { label: 'dark', value: 'dark' },
        { label: 'light', value: 'light' },
        { label: 'light-outline', value: 'light-outline' },
      ] },
      { label: i18next.t('page.element.form.pay.request.button.height.label'), type: 'number', name: 'buttonHeight' },
      Metadata.field,
      RedirectAfterPay.field,
      EnableUrlParamsField.field,
    ],
    validation: Yup.object().shape({
      ...Amount.validation,
      country: Yup.string().required().max(2),
      label: Yup.string().required().max(20),
      ...Metadata.validation,
      ...RedirectAfterPay.validation
    })
  };

  return {
    PaymentRequestButton
  }
}