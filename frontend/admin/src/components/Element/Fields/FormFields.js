import * as Yup from 'yup';
import getCommonFields from './CommonFields';

export default () => {
  const {
    ElementTheme,
    ButtonLabel,
    Amount,
    Metadata,
    RedirectAfterPay,
    EnableAmountField,
    EnablePhoneField,
    EnableUrlParamsField,
    Methods,
    StripeFormTheme,
    StripeFormAutoPaymentMethods,
  } = getCommonFields();

  const Card_Form = {
    defaultValues: {
      theme: '',
      buttonLabel: '',
      amount: 1,
      metadata: [],
      redirect: false,
      enableAmountField: false,
      enablePhoneField: false
    },
    fields: [
      ElementTheme.field,
      Amount.field,
      Metadata.field,
      RedirectAfterPay.field,
      EnableAmountField.field,
      EnablePhoneField.field,
      EnableUrlParamsField.field,
    ],
    validation: Yup.object().shape({
      ...Amount.validation,
      ...Metadata.validation,
      ...RedirectAfterPay.validation,
      ...EnableAmountField.validation,
      ...EnablePhoneField.validation,
    })
  };

  const Form = {
    defaultValues: {
      theme: '',
      amount: 1,
      methods: [],
      metadata: [],
      buttonLabel: '',
      redirect: false,
      enableAmountField: false,
      enablePhoneField: false,
    },
    fields: [
      ElementTheme.field,
      Methods.field,
      Amount.field,
      ButtonLabel.field,
      Metadata.field,
      RedirectAfterPay.field,
      EnableAmountField.field,
      EnablePhoneField.field,
      EnableUrlParamsField.field,
    ],
    validation: Yup.object().shape({
      ...Amount.validation,
      ...Methods.validation,
      ...ButtonLabel.validation,
      ...Metadata.validation,
      ...RedirectAfterPay.validation,
      ...EnableAmountField.validation,
      ...EnablePhoneField.validation,
    })
  };

  const StripePaymentForm = {
    defaultValues: {
      amount: 1,
      methods: [],
      metadata: [],
      buttonLabel: '',
      redirect: false,
      automaticPaymentMethods: false,
      theme: '',
      stripeTheme: 'stripe',
      enableAmountField: false,
    },
    fields: [
      ElementTheme.field,
      Methods.field,
      Amount.field,
      ButtonLabel.field,
      StripeFormTheme.field,
      Metadata.field,
      StripeFormAutoPaymentMethods.field,
      EnableAmountField.field,
      EnableUrlParamsField.field,
    ],
    validation: Yup.object().shape({
      ...ButtonLabel.validation,
      ...StripeFormTheme.validation,
      ...Metadata.validation,
      ...StripeFormAutoPaymentMethods.validation,
      ...EnableAmountField.validation,
    })
  };

  const PlaidForm = {
    defaultValues: {
      theme: '',
      amount: 1,
      metadata: [],
      buttonLabel: '',
      redirect: false,
      enableAmountField: false,
      enablePhoneField: false,
    },
    fields: [
      ElementTheme.field,
      Amount.field,
      ButtonLabel.field,
      Metadata.field,
      RedirectAfterPay.field,
      EnableAmountField.field,
      EnablePhoneField.field,
      EnableUrlParamsField.field,
    ],
    validation: Yup.object().shape({
      ...Amount.validation,
      ...ButtonLabel.validation,
      ...Metadata.validation,
      ...RedirectAfterPay.validation,
      ...EnableAmountField.validation,
      ...EnablePhoneField.validation,
    })
  };

  return {
    Form,
    Card_Form,
    PlaidForm,
    StripePaymentForm,
  }
}