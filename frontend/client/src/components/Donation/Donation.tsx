import React, { useState } from 'react';
import CurrencyInput from '../CurrencyInput';
import { getCurrencySymbol } from '../../utils/Currency';
import useLocale from '../../i18n/useLocale';
import './Donation.scss';

const DONATION_AMOUNT = [1, 5, 10, 20, 50];

const RadioInput = ({ name, label, value, selected, onChange, ...rest }) => {
  const id = name + value;
  return (
    <span className="radio-input">
      <input
        name={name}
        id={id}
        value={value}
        checked={selected}
        onChange={(e) => onChange(parseInt(e.target.value))}
        {...rest}
        type="radio"
      />
      <label htmlFor={id}>{label}</label>
    </span>
  );
};

export default ({ currency = 'USD', onAmountChange, amount, name }) => {
  const { t } = useLocale();
  const [custimize, setCustomize] = useState(false);
  const handleValueChanged = (value) => {
    if (value === -1) {
      setCustomize(true);
      onAmountChange(0);
    } else {
      setCustomize(false);
      onAmountChange(value);
    }
  };
  const currencySymbol = getCurrencySymbol(currency);
  return (
    <div className="donation-button-group">
      <div className="button-group">
        {DONATION_AMOUNT.map((v) => {
          return (
            <RadioInput
              key={v}
              value={v}
              name={name}
              selected={amount === v}
              label={currencySymbol + v}
              onChange={handleValueChanged}
            />
          );
        })}
        <RadioInput
          name={name}
          value="-1"
          label={t('button.other')}
          selected={custimize}
          onChange={handleValueChanged}
        />
      </div>
      {custimize && (
        <div className="custom-input">
          <CurrencyInput
            currency={currency}
            value={amount}
            onChange={onAmountChange}
          />
        </div>
      )}
    </div>
  );
};
