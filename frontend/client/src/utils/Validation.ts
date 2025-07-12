import { getI18n } from '../i18n/I18nSource';

export const validEmail = (email: string): boolean => {
  const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
};

export const validAmount = (amount: string): boolean => {
  const v = parseFloat(amount);
  return !!v && v > 0;
};

export const validFormError = (formData: any): any => {
  const t = getI18n();
  const errors: any = {};
  if (!formData.name) {
    errors.name = t('form.validation.error.required');
  }
  if (!formData.email) {
    errors.email = t('form.validation.error.required');
  }
  // if (!formData.phone) {
  //   errors.phone = t('form.validation.error.required');
  // }
  if (!formData.amount) {
    errors.amount = t('form.validation.error.invalid');
  }
  if (!validEmail(formData.email)) {
    errors.email = t('form.validation.error.invalid');
  }
  if (!validAmount(formData.amount)) {
    errors.amount = t('form.validation.error.invalid');
  }
  return errors;
};
