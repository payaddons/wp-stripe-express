import React, { useState } from 'react';
import SymbolInput from '../CurrencyInput';
import Alert from '../Alert';
import useLocale from '../../i18n/useLocale';
import connectCheckoutPage, {
  InjectedProps,
} from '../../containers/connectCheckoutPage';

export default connectCheckoutPage((props: InjectedProps) => {
  const {
    buttonLabel,
    values: { name, amount: defaultAmount, description },
    currency,
    onSubmit,
    processing,
    error,
  } = props;
  const { t } = useLocale();
  const [amount, setAmount] = useState(defaultAmount || 0);
  const handleSubmit = (e): void => {
    onSubmit(e, {
      quantity: 1,
      price_data: {
        currency,
        unit_amount: Math.round(amount * 100),
        product_data: {
          name,
          description,
          images: [],
        },
      },
    });
  };

  const buttonStyles = {
    margin: '10px 0px',
  };
  return (
    <div className="custom-input">
      <SymbolInput value={amount} onChange={setAmount} currency={currency} />
      <button
        type="submit"
        className="btn btn-primary full-width"
        style={buttonStyles}
        onClick={handleSubmit}
      >
        {processing ? t('button.processing') : buttonLabel}
      </button>
      {error && <Alert message={error} />}
    </div>
  );
});
