import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import {
  getElementList,
  deleteElement,
  setSearchText,
  getSearchedItems,
} from '../redux/ducks/Element';
import Element from '../components/Element/Element';
import { IElement } from '../types';

interface Props {
  items: IElement[],
  searchText: string,
  // getPriceList: () => Promise<IPrice[]>,
  getElementList: () => Promise<IElement[]>,
  deleteElement: () => Promise<null>,
  setSearchText: (text: string) => void
}

const PaymentElementPage: React.FC<Props> = ({ getElementList, deleteElement, ...rest }) => {
  useEffect(() => {
    getElementList();
  }, []);
  return (<Element onDelete={deleteElement} {...rest} />);
}

const mapStateToProps = (state, ownProps) => ({
  items: getSearchedItems(state.element),
  searchText: state.element.searchText,
  ...ownProps
});

export default connect(mapStateToProps, {
  getElementList,
  deleteElement,
  setSearchText,
})(PaymentElementPage)