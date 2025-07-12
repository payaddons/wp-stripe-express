import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { IPrice } from '../types';
import {
  getPriceList,
} from '../redux/ducks/price';
import PricesTable from '../components/Prices/PricesTable';

interface Props {
  items: IPrice[],
  searchText: string,
  setSearchText: (text: string) => void,
  getPriceList: () => void,
}

const PaymentPage: React.FC<Props> = ({ items, getPriceList, ...rest }) => {
  useEffect(() => {
    getPriceList();
  }, []);
  return (<PricesTable items={items} {...rest} />);
}

const mapStateToProps = (state, ownProps) => ({
  items: state.price.items,
  ...ownProps
});

export default connect(mapStateToProps, {
  getPriceList,
})(PaymentPage)