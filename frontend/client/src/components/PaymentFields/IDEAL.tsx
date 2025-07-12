import React from 'react';
import { IdealBankElement } from '@stripe/react-stripe-js';
import { IDEAL_ELEMENT_OPTIONS } from './ElementStyleOption';

const IdealField = ({ onChange }) => (
  <div>
    <IdealBankElement
      className={'stripe-element-input'}
      options={{ ...IDEAL_ELEMENT_OPTIONS }}
      onChange={onChange}
    />
  </div>
);

export default IdealField;
