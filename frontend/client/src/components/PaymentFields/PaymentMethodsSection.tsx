import React from 'react';
import PAYMENMETHODS from '../../consts/PaymentMethodsEnum';
import { CardField, AlipayField, WechatField, IBANField, IDEALField } from '.';
import { getMethods } from './PaymentMethodsConfig';

const PaymentMethodsNavField = ({
  supportedMethods,
  value,
  onChange,
  setError,
}) => {
  const handleChange = (e) => {
    setError(null);
    onChange(e.target.value);
  };

  const MethodItem = (props) => {
    return (
      <li className="visible">
        <label>
          <input
            type="radio"
            name={props.value}
            value={props.value}
            checked={props.checked}
            onChange={props.onChange}
          />
          <span>{props.label}</span>
        </label>
      </li>
    );
  };

  const filteredMethods = getMethods().filter((m) =>
    supportedMethods.includes(m.type)
  );

  return (
    <div>
      <nav className="payment-methods">
        <ul>
          {filteredMethods.map((m) => {
            return (
              <MethodItem
                key={m.type}
                label={m.label}
                value={m.type}
                checked={value === m.type}
                onChange={handleChange}
              />
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

const PaymentMethodsField = ({ value, setError, qrCodeUrl }) => {
  switch (value) {
    case PAYMENMETHODS.CARD:
      return (
        <CardField
          onChange={(e) => {
            setError(e.error && e.error.message);
          }}
        />
      );
    case PAYMENMETHODS.IBAN:
      return (
        <IBANField
          onChange={(e) => {
            setError(e.error && e.error.message);
          }}
        />
      );
    case PAYMENMETHODS.IDEAL:
      return (
        <IDEALField
          onChange={(e) => {
            setError(e.error && e.error.message);
          }}
        />
      );
    case PAYMENMETHODS.ALIPAY:
      return <AlipayField />;
    case PAYMENMETHODS.WECHATPAY:
      return <WechatField QRCodeUrl={qrCodeUrl} />;
    default:
      return null;
  }
};

const PaymentMethodsSection = ({
  supportedMethods = getMethods().map((m) => m.type),
  paymentMethod,
  setPaymentMethod,
  setError,
  qrCode,
}) => (
  <div className="section">
    <PaymentMethodsNavField
      supportedMethods={supportedMethods}
      value={paymentMethod}
      setError={setError}
      onChange={setPaymentMethod}
    />
    <PaymentMethodsField
      value={paymentMethod}
      setError={setError}
      qrCodeUrl={qrCode}
    />
  </div>
);

export default PaymentMethodsSection;
