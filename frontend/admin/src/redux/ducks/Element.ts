import { createSelector } from 'reselect';
import {
  getElement as getElementAPI,
  getElementList as getElementListAPI,
  createElement as createElementAPI,
  updateElement as updateElementAPI,
  deleteElement as deleteElementAPI,
} from '../../services';
import { IElement } from '../../types';

export const CREATE_ELEMENT = 'CREATE_ELEMENT'
export const UPDATE_ELEMENT = 'UPDATE_ELEMENT'
export const DELETE_ELEMENT = 'DELETE_ELEMENT'
export const GET_ELEMENT_LIST = 'GET_ELEMENT_LIST'
export const GET_ELEMENT = 'GET_ELEMENT'
export const SET_ELEMENT_SEARCH = 'SET_ELEMENT_SEARCH'

const initState: {
  items: IElement[],
  searchText: string,
} = {
  items: [],
  searchText: '',
};

export default (state = initState, action) => {
  switch (action.type) {
    case SET_ELEMENT_SEARCH:
      return { ...state, searchText: action.text };
    case GET_ELEMENT:
      return state.items.find(item => item.id === action.data.id) || {};
    case GET_ELEMENT_LIST:
      return { ...state, items: action.data };
    case CREATE_ELEMENT:
      return { ...state, items: state.items.concat(action.data) };
    case DELETE_ELEMENT:
      return { ...state, items: state.items.filter(item => item.id !== action.id) };
    case UPDATE_ELEMENT:
      const newItem = action.data;
      const newItems = state.items.map(item => {
        if (item.id === newItem.id) {
          return {
            ...item,
            ...newItem,
          };
        }
        return item;
      });
      return { ...state, items: newItems };
    default:
      return state;
  }
}

export const getElement = (id: string) => async (dispatch, getState) => {
  const element = await getElementAPI(id);
  return dispatch({
    type: GET_ELEMENT,
    element,
  })
}

export const getElementList = () => async (dispatch, getState) => {
  const { list = [] } = await getElementListAPI();
  return dispatch({
    type: GET_ELEMENT_LIST,
    data: list,
  });
}

export const createElement = (element: IElement) => async (dispatch, getState) => {
  await createElementAPI(element);
  const { list = [] } = await getElementListAPI();
  dispatch({
    type: GET_ELEMENT_LIST,
    data: list,
  });
  dispatch({
    type: 'SHOW_ALERT',
    alertType: 'success',
    message: 'Create Successfully!',
  });
}

export const updateElement = (element: IElement) => async (dispatch, getState) => {
  const res = await updateElementAPI(element);
  dispatch({
    type: 'SHOW_ALERT',
    alertType: 'success',
    message: 'Update Successfully!',
  });
  const { list = [] } = await getElementListAPI();
  dispatch({
    type: GET_ELEMENT_LIST,
    data: list,
  });
  return dispatch({
    type: UPDATE_ELEMENT,
    data: element,
  })
}

export const deleteElement = (id: string) => async (dispatch, getState) => {
  await deleteElementAPI(id);
  dispatch({
    type: 'SHOW_ALERT',
    alertType: 'success',
    message: 'Delete Successfully!',
  });
  return dispatch({
    type: DELETE_ELEMENT,
    id,
  })
}

export const setSearchText = (text: string) => (dispatch) => {
  return dispatch({
    type: SET_ELEMENT_SEARCH,
    text,
  });
};

// Selector
const getSearchTextSelector = state => state.searchText;
const getItemsSelector = state => state.items;
export const getSearchedItems = createSelector(
  [getSearchTextSelector, getItemsSelector],
  (searchText, items) => {
    return items.filter(item => item.type.toLowerCase().includes(searchText.toLowerCase()));
  });


const getItemSelector = (state, props) => state.element.items.find(p => parseInt(p.id) === parseInt(props.id))
export const getSelectedItem = createSelector(
  [getItemSelector],
  (item) => {
    return item;
  });