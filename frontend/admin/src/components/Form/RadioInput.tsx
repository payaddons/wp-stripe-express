import React from 'react';
import './RadioInput.scss';

const RadioInput = ({ name, label, value, selected, onChange, ...rest }) => {
  const id = name + value;
  return (
    <span className="radio-input">
      <input
        name={name}
        id={id}
        value={value}
        checked={selected}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
        type="radio"
      />
      <label htmlFor={id}>{label}</label>
    </span>
  );
};

export default RadioInput;