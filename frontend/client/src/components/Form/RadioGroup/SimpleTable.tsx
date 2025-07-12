import React from 'react';
import classnames from 'classnames';
import { formatPrice } from '../../../utils/Currency';
import './SimpleTable.scss';

const RadioItem = ({
  value,
  checked,
  onChanged,
  title,
  subTitle,
  desc,
  ...rest
}) => {
  const classNames = classnames({
    'radio-item': true,
    'radio-item--checked': checked,
  });

  return (
    <div className={classNames} onClick={(e) => onChanged(value)}>
      <div>
        <input type="radio" value={value} checked={checked} {...rest} />
        <span>{title}</span>
      </div>
      <div>
        <span>{subTitle}</span>
      </div>
    </div>
  );
};

const formatPricingLabel = (currency, amount, recurring) => {
  if (!recurring) {
    return `${formatPrice(amount, currency)}`;
  }
  return `${formatPrice(amount, currency)} / ${
    recurring.interval_count > 1 ? recurring.interval_count : ''
  } ${recurring.interval}`;
};

const formatPriceItem = (price) => {
  return {
    value: price.id,
    title: price.product.name,
    subTitle: formatPricingLabel(
      price.currency,
      price.unit_amount,
      price.recurring
    ),
    desc: '',
  };
};
export default ({ prices = [], name = 'pricing-radio', value, onChanged }) => {
  const formatedPrices = prices.map(formatPriceItem);
  return (
    <div className="radio-group radio-group__table">
      {formatedPrices.map((item) => {
        return (
          <RadioItem
            key={item.value}
            name={name}
            onChanged={onChanged}
            checked={item.value === value}
            {...item}
          />
        );
      })}
    </div>
  );
};
