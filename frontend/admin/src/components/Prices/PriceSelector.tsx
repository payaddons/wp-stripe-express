import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { IPrice } from '../../types';
import { getPriceList } from '../../redux/ducks/price';
import { formatPricingLabel } from '../../utils/common';

const formatPriceItem = (price: IPrice) => {
  return `${price.product.name} ${formatPricingLabel(price.currency, price.unit_amount, price.recurring)}`;
}

const Select = (props) => {
  const { value, items, getPriceList: getPriceListAPI, ...rest } = props;
  const options = items.map((item:IPrice) => <option key={item.id} value={item.id}> {formatPriceItem(item)} </option>);
  const selectOptions = [...options];

  useEffect(() => {
    getPriceListAPI();
  }, []);
  return (
    <div className='dropdown'>
      <select value={value} {...rest}>
        <option value={''}> Please select </option>
        {
          selectOptions
        }
      </select>
    </div>
  );
};

export default connect((state) => ({
  items: state.price.items,
}), { getPriceList })(Select)
