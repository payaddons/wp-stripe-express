import axios from 'axios';

export const post = (url: string, data: Record<string, any>): any => {
  return axios.post(url, data);
};

export const get = (url: string): any => {
  return axios.get(url);
};

// Add a request interceptor
axios.interceptors.request.use(
  (config) => {
    // Do something before request is sent
    return config;
  },
  (error) => {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
axios.interceptors.response.use(
  ({ data }) => {
    return data;
  },
  (error) => {
    let message = error.message;
    if (error.response && error.response.status === 400) {
      message = error.response.data.message || error.response.data;
    }
    return Promise.reject(message || 'unexpected error');
  }
);
