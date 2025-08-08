import axios from 'axios';
import config from 'config';

const api = axios.create({
  baseURL: config.get<string>('api_bitx.url'),
  headers: {
    Accept: 'application/json, text/javascript',
    'Content-Type': 'application/json',
    Authorization: `Token ${config.get<string>('api_bitx.token')}`,
  },
});

// tslint:disable-next-line: no-default-export
export default api;
