import React from 'react';
import Alert from '../Alert';
import useLocale from '../../i18n/useLocale';
import connectCheckoutPage, {
  InjectedProps,
} from '../../containers/connectCheckoutPage';

const SimpleButton = (props: InjectedProps) => {
  const {
    buttonLabel,
    values: { price, name, amount, description, images, quantity = 1 },
    currency,
    onSubmit,
    processing,
    error,
  } = props;
  const { t } = useLocale();
  const handleSubmit = (e): void => {
    if (price) {
      onSubmit(e, {
        quantity,
        price,
      });
    } else {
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
    }
  };
  return (
    <React.Fragment>
      <button
        type="submit"
        className="btn btn-primary full-width"
        onClick={handleSubmit}
      >
        {processing ? t('button.processing') : buttonLabel}
      </button>
      {error && <Alert message={error} />}
    </React.Fragment>
  );
};

export default connectCheckoutPage(SimpleButton);
