// store/redux/dataSlice.js
import { createSlice } from '@reduxjs/toolkit';

const dataSlice = createSlice({
  name: 'apiStore',
  initialState: {
    list: [], // Ini akan menyimpan data pesanan lokal kita
  },
  reducers: {
    setOrders: (state, action) => {
      state.list = action.payload;
    },
    addOrderLocal: (state, action) => {
      // Tambah ke depan agar otomatis jadi yang terbaru
      state.list = [action.payload, ...state.list];
    },
    updateOrderLocal: (state, action) => {
      const index = state.list.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    removeOrder: (state, action) => {
      state.list = state.list.filter(item => item.id !== action.payload);
    },
  },
});

export const { setOrders, addOrderLocal, updateOrderLocal, removeOrder } = dataSlice.actions;
export default dataSlice.reducer;