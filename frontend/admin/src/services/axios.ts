import axios, { AxiosRequestConfig } from 'axios';
import get from 'lodash/get';
import store from '../redux/configureStore';

type Config = AxiosRequestConfig;

const configAxios = () => {
  const prepareConfig = (config: string | Config) => {
    const axiosConfig = typeof config === 'string' ? { url: config } : config;
    return axiosConfig;
  };

  const instance = (config: Config) => {
    return axios({
      ...config,
      url: config.url,
    });
  };

  const get = (url: string) => {
    return axios({
      url,
      method: 'get',
    });
  };

  const post = (url: string, data: Object) => {
    return axios({
      url,
      data,
      method: 'post',
    });
  };

  const del = (url: string) => {
    const axiosConfig = prepareConfig(url);

    return instance({
      ...axiosConfig,
      method: 'delete',
    });
  };

  const put = (config: Config | any, data?: any) => {
    const formatConfig = config.url ? config : { url: config };
    const axiosConfig = prepareConfig({
      ...formatConfig,
      data,
    });

    return instance({
      ...axiosConfig,
      method: 'put',
    });
  };

  return {
    get,
    post,
    del,
    put,
  };
};

// Add a request interceptor
axios.interceptors.request.use((config: Config) => {
  store.dispatch({type: 'SHOW_LOADING'});
  const nonce = get(window, 'wp_stripe_setting.nonce');
  config.params = { ...config.params || {}, _wpnonce: nonce};
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Add a response interceptor
axios.interceptors.response.use(({ data }) => {
  store.dispatch({type: 'HIDE_LOADING'});
  return data;
}, (err) => {
  const message = err?.response?.data?.message || err.message || 'Something wrong!';
  store.dispatch({type: 'HIDE_LOADING'});
  store.dispatch({
    type: 'SHOW_ALERT',
    alertType: 'error',
    message
  });
  return Promise.reject(message);
});

export default configAxios();