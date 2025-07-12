import React, { useState } from 'react';
import DonateSection from '../Donation/Donation';
import useLocale from '../../i18n/useLocale';
import Alert from '../Alert';
import connectCheckoutPage, {
  InjectedProps,
} from '../../containers/connectCheckoutPage';
import './Donation.scss';

export default connectCheckoutPage((props: InjectedProps) => {
  const {
    buttonLabel,
    values: { name, amount: defaultAmount, quantity, description, images },
    currency,
    onSubmit,
    processing,
    error,
  } = props;
  const randomID = Math.floor(Math.random() * 10) + '';
  const { t } = useLocale();
  const [amount, setAmount] = useState(defaultAmount || 0);
  const handleSubmit = (e): void => {
    onSubmit(e, {
      quantity,
      price_data: {
        currency,
        unit_amount: Math.round(amount * 100),
        product_data: {
          name,
          description,
          images,
        },
      },
    });
  };
  return (
    <div className="donation">
      <DonateSection
        currency={currency}
        onAmountChange={setAmount}
        amount={amount}
        name={name + randomID}
      />
      <button
        type="submit"
        className="btn btn-primary full-width"
        onClick={handleSubmit}
      >
        {processing ? t('button.processing') : buttonLabel}
      </button>
      {error && <Alert message={error} />}
    </div>
  );
});
