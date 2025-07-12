import { combineReducers } from 'redux';

import setting from './setting';
import permission from './permission';
import application from './application';
import element from './Element';
import price from './price';

export default combineReducers({
  setting,
  permission,
  application,
  element,
  price
})