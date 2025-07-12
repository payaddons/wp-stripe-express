import React, { useRef, useEffect } from 'react';
import classnames from 'classnames';
import { getCurrencySymbol } from '../utils/Currency';

export default ({
  currency,
  value,
  onChange,
  error,
  placeholder,
  prefixSymbol = true,
  ...rest
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const inputEl = inputRef.current;
    const focusHandler = function () {
      inputEl.parentElement.classList.add('active');
    };
    const blurHandler = function () {
      inputEl.parentElement.classList.remove('active');
    };
    inputEl.addEventListener('focus', focusHandler);
    inputEl.addEventListener('blur', blurHandler);
    return () => {
      if (inputEl) {
        inputEl.removeEventListener('focus', focusHandler);
        inputEl.removeEventListener('blur', focusHandler);
      }
    };
  }, []);
  const classNames = classnames('input-group', 'form-control', {
    'is-invalid': !!error,
  });
  return (
    <div className={classNames}>
      {prefixSymbol && (
        <span className="input-group-addon prefix">
          {getCurrencySymbol(currency)}
        </span>
      )}
      <input
        ref={inputRef}
        type="text"
        className="form-control"
        placeholder={placeholder}
        value={value}
        autoComplete="off"
        onChange={(e) => onChange(e.target.value)}
        name="amount"
        {...rest}
      />
      {!prefixSymbol && (
        <span className="input-group-addon suffix">
          {getCurrencySymbol(currency)}
        </span>
      )}
    </div>
  );
};
