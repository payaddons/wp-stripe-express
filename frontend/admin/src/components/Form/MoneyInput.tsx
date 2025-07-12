import React from 'react';
import { useTranslation } from 'react-i18next';
import { SupportedCurrencyList } from '../../consts/Currency';
import { paymentMethodUrl } from '../../consts/Template';

export default ({ currency, onCurrencyChange, disabled = false, ...rest }) => {
  const { t } = useTranslation();
  const handleCurrencyChange = (e) => {
    onCurrencyChange(e.target.value);
  }
  const options = SupportedCurrencyList.map(key => ({ value: key, label: key.toUpperCase() })).map(({ label, value }) => <option key={value} value={value}> {label} </option>);
  return (
    <>
      <div className="currency-input">
        <input {...rest} type="text" className="regular-text" disabled={disabled} />
        <select value={currency} onChange={handleCurrencyChange} disabled={disabled} >
          {options}
        </select>
      </div>
      <a href={paymentMethodUrl} target="_blank" rel="noopener noreferrer">{t('page.element.form.methods.money.label.tip')}</a>
    </>
  )
}