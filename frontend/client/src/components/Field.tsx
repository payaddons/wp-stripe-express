import React from 'react';
import { CardField as Card } from './PaymentFields';

const Field = (props) => {
  const {
    label,
    id,
    type,
    required,
    autoComplete,
    value,
    onChange,
    error,
    component: Comp,
    ...rest
  } = props;
  return (
    <div className="form-group row">
      <label htmlFor={id} className="col-sm-2 col-form-label">
        {label}
      </label>
      <div className="col-sm-10">
        {Comp ? (
          <Comp {...props} />
        ) : (
          <input
            className={error ? 'form-control is-invalid' : 'form-control'}
            id={id}
            type={type}
            required={required}
            autoComplete={autoComplete}
            value={value}
            onChange={onChange}
            {...rest}
          />
        )}

        {/* <div className="invalid-feedback">{error}</div> */}
      </div>
    </div>
  );
};

export const CardField = ({ id, label, onChange }) => {
  return (
    <div className="form-group row">
      <label htmlFor={id} className="col-sm-2 col-form-label">
        {label}
      </label>
      <div className="col-sm-10">
        <Card onChange={onChange} />
      </div>
    </div>
  );
};

export default Field;
