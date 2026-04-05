import axios from 'axios';

const api = axios.create({
  // Gunakan /product sesuai resource di MockAPI kamu
  baseURL: 'https://69d1f7b15043d95be9714cc9.mockapi.io/product'
});

export default api;