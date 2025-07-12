import { createSelector } from 'reselect';
import {
  getPriceList as getPriceListAPI,
} from '../../services';
import { IPrice } from '../../types';

export const GET_PRICE_LIST = 'GET_PRICE_LIST'
export const GET_PRICE = 'GET_PRICE'
export const SET_PRICE_SEARCH = 'SET_PRICE_SEARCH'

const initState: {
  items: IPrice[],
  searchText: string,
  fetched: boolean,
} = {
  items: [],
  searchText: '',
  fetched: false,
};

export default (state = initState, action) => {
  switch (action.type) {
    case SET_PRICE_SEARCH:
      return { ...state, searchText: action.text };
    case GET_PRICE:
      return state.items.find(item => item.id === action.data.id) || {};
    case GET_PRICE_LIST:
      return { ...state, items: action.data, fetched: true };
    default:
      return state;
  }
}

export const getPriceList = () => async (dispatch, getState) => {
  // Check Cache
  if(getState().price.fetched) return;
  const { list = [] } = await getPriceListAPI();
  return dispatch({
    type: GET_PRICE_LIST,
    data: list,
  });
}

export const setSearchText = (text: string) => (dispatch) => {
  return dispatch({
    type: SET_PRICE_SEARCH,
    text,
  });
};

// Selector
const getSearchText = state => state.searchText;
const getItems = state => state.items;
export const getSearchedItems = createSelector(
  [getSearchText, getItems],
  (searchText, items) => {
    return items.filter(item => item.type.toLowerCase().includes(searchText.toLowerCase()));
  });

const getItemSelector = (state, props) => state.items.find(p => p.id === props.id)
export const getSelectedItem = createSelector(
  [getItemSelector],
  (item) => {
    return item;
  });