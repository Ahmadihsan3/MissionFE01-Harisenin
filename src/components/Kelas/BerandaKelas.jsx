import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api'; // Import instance axios
import Headers from '../Header';
import FooterBeranda from '../Footer';
import SidebarKelas from './SidebarKelas';
import OrderlistKelas from './OrderlistKelas';

const BerandaKelas = () => {
  const navigate = useNavigate();
  const [dataKelas, setDataKelas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fungsi READ menggunakan Axios
  const fetchData = async () => {
    try {
      setLoading(true);
      // Axios otomatis mengembalikan data di properti .data
      const response = await api.get('/'); 
      setDataKelas(response.data);
      setError(null);
    } catch (err) {
      console.error("Detail Error:", err);
      setError("Gagal memuat data dari server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Fungsi DELETE menggunakan Axios
  const handleDelete = async (id) => {
    if (window.confirm("Hapus produk ini?")) {
      try {
        await api.delete(`/${id}`);
        // Update state lokal tanpa reload halaman
        setDataKelas(dataKelas.filter(item => item.id !== id));
        alert("Data berhasil dihapus!");
      } catch (err) {
        alert("Gagal menghapus data.");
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
            <button 
              onClick={() => navigate('/kelas/tambah')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-bold"
            >
              + Tambah Produk
            </button>
          </div>

          {/* Menampilkan pesan error jika API gagal */}
          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4 text-sm font-medium">
              ⚠️ {error}
            </div>
          )}

          {/* Loading Skeleton Sederhana */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(n => (
                <div key={n} className="h-32 bg-gray-200 animate-pulse rounded-xl"></div>
              ))}
            </div>
          ) : (
            <OrderlistKelas data={dataKelas} onDelete={handleDelete} />
          )}
        </div>
      </main>
      <FooterBeranda />
    </div>
  );
};

export default BerandaKelas;