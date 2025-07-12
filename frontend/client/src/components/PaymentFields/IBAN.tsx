import React from 'react';
import { IbanElement } from '@stripe/react-stripe-js';
import StyleOptions from './ElementStyleOption';

const customOption = { supportedCountries: ['SEPA'] };
const IBANField = ({ onChange }) => (
  <div>
    <IbanElement
      className={'stripe-element-input stripe-element-input__card'}
      options={{ ...StyleOptions, ...customOption }}
      onChange={onChange}
    />
  </div>
);

export default IBANField;
