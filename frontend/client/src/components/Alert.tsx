import React from 'react';
import Icon from './Icon';
import './Alert.scss';

export enum AlertType {
  error = 'error',
  info = 'info',
  success = 'success',
}

interface Props {
  type?: AlertType;
  message?: string;
}

const AlertMessage = ({ type = AlertType.error, message = '' }: Props) => {
  const className = `alert-message ${type}`;
  return (
    <div className={className} role="alert">
      <span className="icon-span">
        {type === AlertType.error && <Icon name="close_circle" size={20} />}
        {type === AlertType.success && <Icon name="checked" size={20} />}
      </span>
      <span className="message">{message}</span>
    </div>
  );
};

export default AlertMessage;
