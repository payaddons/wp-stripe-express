import * as Yup from 'yup';
import getCommonFields from './CommonFields';

export default () => {
  const {
    ElementTheme,
    ButtonTheme,
    ButtonLabel,
    Amount,
    Metadata,
    ButtonSize,
    RedirectAfterPay,
    EnableAmountField,
    EnablePhoneField,
    EnableUrlParamsField,
  } = getCommonFields();

  const DigitalPayConfig = {
    defaultValues: {
      theme: '',
      amount: 1,
      metadata: [],
      redirect: false,
      enableAmountField: false,
      enablePhoneField: false,
      buttonTheme: 'light',
      buttonSize: 'md',
    },
    fields: [
      ElementTheme.field,
      Amount.field,
      ButtonLabel.field,
      ButtonTheme.field,
      ButtonSize.field,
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
    DigitalPayConfig
  }
}