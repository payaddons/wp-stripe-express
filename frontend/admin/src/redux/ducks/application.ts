import { Types as AlertTypes } from '../../components/Alert/Alert';

export const SHOW_LOADING = 'SHOW_LOADING'
export const HIDE_LOADING = 'HIDE_LOADING'
export const SHOW_ALERT = 'SHOW_ALERT'
export const HIDE_ALERT = 'HIDE_ALERT'
export const SET_LANGUAGE = 'SET_LANGUAGE'

const initState: {
  language: string,
  loading: boolean,
  alert: {
    visible: boolean,
    alertType: AlertTypes,
    timeout: number,
    message: string,
  }
} = {
  language: 'en',
  loading: false,
  alert: {
    alertType: null,
    message: '',
    timeout: 5*1000,
    visible: false,
  }
}

export default function reducer(state = initState, action) {
  switch (action.type) {
    case SET_LANGUAGE:
      return {
        ...state,
        language: action.data,
      };
    case SHOW_LOADING:
      return {
        ...state,
        loading: true,
      };
    case HIDE_LOADING:
      return {
        ...state,
        loading: false,
      };
    case SHOW_ALERT:
      return {
        ...state,
        alert: {
          ...state.alert,
          visible: true,
          message: action.message,
          alertType: action.alertType,
        },
      };
    case HIDE_ALERT:
      return {
        ...state,
        alert: {
          ...state.alert,
          visible: false,
          message: '',
          alertType: null,
        },
      };
    default:
      return state;
  }
}

export const showAlert = (type: AlertTypes, message: string) => (dispatch) => {
  return dispatch({
    type: SHOW_ALERT,
    alertType: type,
    message
  });
}

export const hideAlert = () => (dispatch) => {
  return dispatch({
    type: HIDE_ALERT
  });
}

export const showLoading = () => (dispatch) => {
  return dispatch({
    type: SHOW_LOADING
  });
}

export const hideLoading = () => (dispatch) => {
  return dispatch({
    type: SHOW_LOADING
  });
}