import axios from 'axios';

const api = axios.create({
  baseURL: 'https://69d1f7b15043d95be9714cc9.mockapi.io'
});

// --- API UNTUK HALAMAN KELAS (PRODUK) ---
export const getProducts = () => api.get('/product');
export const addProduct = (data) => api.post('/product', data); // Gunakan ini untuk Tambah
export const editProduct = (id, data) => api.put(`/product/${id}`, data); // Gunakan ini untuk Edit
export const deleteProduct = (id) => api.delete(`/product/${id}`);

// --- API UNTUK HALAMAN PESANAN (MISSION REDUX) ---
export const getOrders = () => api.get('/pesanan');
export const deleteOrder = (id) => api.delete(`/pesanan/${id}`);

export default api;