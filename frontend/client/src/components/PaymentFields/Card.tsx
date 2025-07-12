import React from 'react';
import { CardElement } from '@stripe/react-stripe-js';

const CardField = ({ onChange }) => (
  <CardElement
    onChange={onChange}
    className={'stripe-element-input stripe-element-input__card'}
  />
);

export default CardField;
