import { boot } from 'quasar/wrappers';
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://cotizador.alogistics.mx/Cotizador-API/public/api',
  timeout: 10000,
});

export default boot(({ app }) => {
  app.config.globalProperties.$axios = api;
});

export { api };
