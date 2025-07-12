import React from "react";
import ReactDOM from "react-dom";
import { Provider } from 'react-redux';
import axios from 'axios';
import get from 'lodash/get';
import store from './redux/configureStore';
import App from "./components/App";
import './i18n';
import './fonts/iconfont';
import './sass/main.scss';

declare global {
  interface Window { wp_stripe_setting: any; }
}

axios.defaults.baseURL = get(window, 'wp_stripe_setting.api_url') || 'http://localhost:3000/v1/admin';

store.dispatch({
  type: 'SET_LANGUAGE',
  data: get(window, 'wp_stripe_setting.language') || 'zh-Hans'
});

ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById("wp_stripe_express_admin")
);