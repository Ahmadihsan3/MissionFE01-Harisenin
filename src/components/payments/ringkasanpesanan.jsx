import React from 'react';
import { useNavigate } from 'react-router-dom';

const RingkasanPesanan = () => {
    const navigate = useNavigate();

    const clickNextBayar = () => {
        navigate('/berandabayar'); // Arahkan ke halaman Product
    };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm w-full mx-auto">
      {/* Judul */}
      <h2 className="text-xl font-bold text-gray-800 mb-6">Ringkasan Pesanan</h2>

      <div className="space-y-5">
        {/* Item Produk */}
        <div className="flex justify-between items-start gap-10">
          <p className="text-gray-500 text-base flex-1">
            Video Learning: Gapai Karier Impianmu sebagai Seorang UI/UX Designer & Product Manager.
          </p>
          <p className="font-semibold text-gray-700 whitespace-nowrap">
            Rp 767.500
          </p>
        </div>

        {/* Biaya Admin */}
        <div className="flex justify-between items-center">
          <p className="text-gray-500 text-base">Biaya Admin</p>
          <p className="font-semibold text-gray-700">Rp 7.000</p>
        </div>

        {/* Garis Pembatas Gray Thin */}
        <div className="border-t border-gray-200 pt-5 mt-2">
          {/* Total Pembayaran */}
          <div className="flex justify-between items-center">
            <p className="font-bold text-gray-800">Total Pembayaran</p>
            <p className="font-bold text-[#3ECF4C] text-xl">Rp 774.500</p>
          </div>
        </div>

        {/* Tombol Beli Sekarang */}
        <button className="w-full bg-[#3ECF4C] hover:bg-green-600 text-white font-semibold py-3 rounded-lg text-lg transition-all duration-200 mt-2" onClick={clickNextBayar}>
          Beli Sekarang
        </button>
      </div>
    </div>
  );
};

export default RingkasanPesanan;