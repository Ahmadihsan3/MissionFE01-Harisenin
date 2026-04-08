import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Headers from '../Header';
import FooterBeranda from '../Footer';
import SidebarPesanan from './SidebarPesanan';
import OrderlistPesanan from './OrderlistPesanan';
import { removeOrder } from '../../store/redux/dataSlice';

const BerandaPesanan = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Mengambil data langsung dari Redux
  const dataPesanan = useSelector((state) => state.apiStore.list);

  const handleDelete = (id) => {
    if (window.confirm("Hapus pesanan ini dari daftar lokal?")) {
      dispatch(removeOrder(id));
    }
  };

  return (
    <div className="bg-[#FFFDF3] min-h-screen">
      <Headers />
      
      <div className="max-w-7xl mx-auto px-4 pt-10 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-gray-800">Pesanan Lokal</h2>
          <p className="text-sm text-gray-500">Data ini hanya tersimpan sementara di browser.</p>
        </div>
        <button 
          onClick={() => navigate('/pesanan/tambah')}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg transition-all active:scale-95"
        >
          + Tambah Pesanan
        </button>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-8">
        <SidebarPesanan />
        <OrderlistPesanan data={dataPesanan} onDelete={handleDelete} />
      </main>
      
      <FooterBeranda />
    </div>
  );
};

export default BerandaPesanan;