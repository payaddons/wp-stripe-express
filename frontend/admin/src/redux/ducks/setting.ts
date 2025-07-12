import { ISetting } from '../../types';
import {  
  getSetting as getSettingAPI, 
  saveSetting as saveSettingAPI
} from '../../services';
import Currency from '../../consts/Currency';
import { MODE } from '../../consts/Enum';

export const SAVE_SETTING = 'SAVE_SETTING'
export const GET_SETTING = 'GET_SETTING'

const initState: ISetting = {
  mode: MODE.TEST,
  testKey: '',
  testSecret: '',
  liveKey: '',
  liveSecret: '',
  currency: Currency.USD,
  successUrl: '',
  cancelUrl: '',
  webhookSecret: '',
  debug: true,
  keepData: true,
  language: 'auto',
};

export default function reducer(state = initState, action) {
  switch(action.type) {
    case SAVE_SETTING:
      return {...action.setting};
    case GET_SETTING:
      return action.setting;
    default:
      return state;
  }
}

export const saveSetting = (setting: ISetting) => async (dispatch) => {
  await saveSettingAPI(setting);
  dispatch({
    type: 'SHOW_ALERT',
    alertType: 'success',
    message: 'Save Successfully!',
  });
  return dispatch({ type: SAVE_SETTING, setting });
}

export const getSetting = () => async (dispatch, getState) => {
  const setting = await getSettingAPI();
  return dispatch({
    type: GET_SETTING,
    setting,
  })
}