import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProducts, deleteProduct } from '../api'; // Pastikan path ../../api benar
import Headers from '../Header';
import FooterBeranda from '../Footer';
import SidebarKelas from './SidebarKelas'; // Pastikan file ini ada di folder yang sama
import OrderlistKelas from './OrderlistKelas'; // Pastikan file ini ada di folder yang sama

const BerandaKelas = () => {
  const navigate = useNavigate();
  const [dataKelas, setDataKelas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getProducts(); 
      setDataKelas(response.data);
      setError(null);
    } catch (err) {
      setError("Gagal memuat data kelas.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Hapus produk ini?")) {
      try {
        await deleteProduct(id);
        setDataKelas(dataKelas.filter(item => item.id !== id));
      } catch (err) {
        alert("Gagal menghapus.");
      }
    }
  };

  return (
    <div className="bg-[#FFFDF3] min-h-screen">
      <Headers />
      <main className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <SidebarKelas />
        <div className="flex-1">
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Manajemen Produk</h2>
            <button onClick={() => navigate('/kelas/tambah')} className="bg-orange-500 text-white px-6 py-2 rounded-lg font-bold">
              + Tambah Produk
            </button>
          </div>
          {loading ? <p>Loading...</p> : <OrderlistKelas data={dataKelas} onDelete={handleDelete} />}
        </div>
      </main>
      <FooterBeranda />
    </div>
  );
};

export default BerandaKelas;