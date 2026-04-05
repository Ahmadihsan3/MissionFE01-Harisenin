import React from 'react';
import { navigate, useNavigate } from 'react-router-dom';

const Metodebayar = () => {
  const navigate = useNavigate();

  const handleGridItemClick = () => {
        navigate('/ubah'); // Arahkan ke halaman Product
  };
  
  return (
    <div className="w-full mx-auto p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
      
      {/* Bagian Metode Pembayaran (Box BCA) */}
      <h2 className="text-lg font-bold text-gray-800 mb-4">Metode Pembayaran</h2>
      <div className="border-2 border-orange-400 rounded-xl p-8 mb-8 bg-white flex flex-col items-center justify-center space-y-4">
        <div className="flex items-center space-x-2">
          <img src="/assets/bca.png" alt="BCA" className="h-10 object-contain" />
          <span className="text-3xl font-bold text-[#0066AE]">BCA</span>
        </div>
        <p className="text-gray-700 font-medium text-lg">Bayar Melalui Virtual Account BCA</p>
        <div className="flex items-center space-x-3 text-xl font-bold text-gray-800">
          <span>11739 081234567890</span>
          <button className="text-orange-500 text-base font-semibold hover:underline">Salin</button>
        </div>
      </div>

      {/* Bagian Ringkasan Pesanan */}
      <h2 className="text-lg font-bold text-gray-800 mb-4">Ringkasan Pesanan</h2>
      <div className="space-y-4 text-gray-600">
        <div className="flex justify-between items-start gap-10">
          <p className="flex-1 leading-relaxed">
            Video Learning: Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product Manager.
          </p>
          <p className="font-semibold text-gray-800 whitespace-nowrap">Rp 767.500</p>
        </div>
        
        <div className="flex justify-between items-center">
          <p>Biaya Admin</p>
          <p className="font-semibold text-gray-800">Rp 7.000</p>
        </div>

        <hr className="border-gray-200 my-4" />

        <div className="flex justify-between items-center">
          <p className="font-bold text-gray-800 text-lg">Total Pembayaran</p>
          <p className="font-bold text-[#3ECF4C] text-2xl">Rp 774.500</p>
        </div>
      </div>

      {/* Bagian Tombol Aksi */}
      <div className="grid grid-cols-2 gap-4 mt-8">
        <button className="py-3 px-4 border border-[#3ECF4C] text-[#3ECF4C] font-bold rounded-lg hover:bg-green-50 transition-colors" onClick={handleGridItemClick}>
          Ganti Metode Pembayaran
        </button>
        <button className="py-3 px-4 bg-[#3ECF4C] text-white font-bold rounded-lg hover:bg-green-600 transition-colors">
          Bayar Sekarang
        </button>
      </div>

    </div>
  );
};

export default Metodebayar;