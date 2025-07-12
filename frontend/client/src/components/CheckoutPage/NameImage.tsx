import React from 'react';
import Alert from '../Alert';
import { formatPrice } from '../../utils/Currency';
import connectCheckoutPage, {
  InjectedProps,
} from '../../containers/connectCheckoutPage';
import './NameImage.scss';

export interface NameImage {
  name: string;
  currency: string;
  amount: number;
  quantity: number;
  description: string;
  images: string[];
}

export default connectCheckoutPage((props: InjectedProps) => {
  const {
    buttonLabel,
    values: { name, amount, quantity, description, images },
    currency,
    onSubmit,
    processing,
    error,
  } = props;
  const amountLabel = formatPrice(amount * quantity, currency);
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
    <div className="product-container">
      <div className="content">{images && <img src={images[0]} alt="" />}</div>
      <div className="footer">
        <div className="footer-field">
          <div className="product-desc">
            <span className="name">{description}</span>
            <span className="amount">{amountLabel}</span>
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            onClick={handleSubmit}
          >
            {processing ? 'Processing...' : buttonLabel}
          </button>
        </div>
        <div className="footer-error">{error && <Alert message={error} />}</div>
      </div>
    </div>
  );
});
