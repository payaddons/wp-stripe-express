import React, { useState } from 'react';
import Icon from './Icon';
import './PaymentSuccess.scss';

export const SuccessIcon = () => {
  return <div className="icon">{<Icon name="check_mark" />}</div>;
};

export default ({ title = '' }) => {
  const label = title || 'Payment successful';
  const [check, setCheck] = useState(false);

  setTimeout(() => {
    setCheck(true);
  }, 500);
  return (
    <div className={check ? 'payment-success submitted' : 'payment-success'}>
      <Icon name="checked" />
      <Icon name="check_mark" />
      <span>{label}</span>
    </div>
  );
};
