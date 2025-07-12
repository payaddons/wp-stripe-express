import React from 'react';
import uniqueId from 'lodash/uniqueId';
import useLocale from '../i18n/useLocale';
import Field from './Field';
import CurrencyInput from './CurrencyInput';

// [
//   {
//     name: 'name',
//     enable: true,
//     required: true,
//     defaultValue: '',
//     type: 'text',
//   },
//    {
//     name: 'email',
//     enable: true,
//     required: true,
//     defaultValue: '',
//     type: 'email',
//   },
// ]

const ContactSection = ({
  billingDetails,
  setBillingDetails,
  error = {},
  currency = 'usd',
  enablePhone,
  enableAmount,
  children,
}) => {
  const { t } = useLocale();
  return (
    <div className="section">
      <Field
        label={t('form.name.label')}
        id={uniqueId('name_')}
        name="name"
        type="text"
        required
        autoComplete="name"
        value={billingDetails.name}
        error={error.name || ''}
        onChange={(e) => {
          setBillingDetails({ ...billingDetails, name: e.target.value });
        }}
      />
      <Field
        label={t('form.email.label')}
        id={uniqueId('email_')}
        name="email"
        type="email"
        required
        autoComplete="email"
        value={billingDetails.email}
        error={error.email || ''}
        onChange={(e) => {
          setBillingDetails({ ...billingDetails, email: e.target.value });
        }}
      />
      {enablePhone && (
        <Field
          label={t('form.phone.label')}
          id={uniqueId('phone_')}
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          value={billingDetails.phone}
          error={error.phone || ''}
          onChange={(e) => {
            setBillingDetails({ ...billingDetails, phone: e.target.value });
          }}
        />
      )}
      {enableAmount && (
        <Field
          label={t('form.amount.label')}
          id={uniqueId('amount_')}
          name="amount"
          type="text"
          required
          autoComplete="amount"
          value={billingDetails.amount}
          error={error.amount || ''}
          onChange={(value) => {
            setBillingDetails({ ...billingDetails, amount: value });
          }}
          component={CurrencyInput}
          currency={currency}
        />
      )}
      {children}
    </div>
  );
};

export default ContactSection;
