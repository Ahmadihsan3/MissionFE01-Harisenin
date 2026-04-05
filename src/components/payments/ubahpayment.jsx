import React from 'react';
import HeaderBeranda from '../Header';
import Footer from '../Footer';
import PenawaranProduct from '../product/penawaran-product';
import { navigate, useNavigate } from 'react-router-dom';

const UbahPayments = () => {
    const navigate = useNavigate();

  const handleGridItemClick = () => {
        navigate('/success'); // Arahkan ke halaman Product
    };
    
    
  return (
    // Latar belakang krem muda sesuai gambar
    <div className="min-h-screen bg-[#FCFBE9] flex flex-col font-sans">
      <HeaderBeranda />

      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* SISI KIRI: Konten Utama */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Ringkasan Belanja */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Ringkasan Belanja</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Total Harga (3 barang)</span>
                  <span>Rp 767.500</span>
                </div>
                <div className="flex justify-between text-gray-600 pb-6 border-b border-gray-100">
                  <span>Ongkos Kirim</span>
                  <span>Rp 7.000</span>
                </div>
                <div className="flex justify-between pt-2 items-center">
                  <span className="font-bold text-gray-800">Total Pembayaran</span>
                  <span className="font-bold text-[#3ECF4C] text-xl">Rp 774.500</span>
                </div>
              </div>
            </div>

            {/* Pilihan Metode Pembayaran */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Ubah Metode Pembayaran</h2>
              <div className="space-y-3">
                {['Transfer Bank', 'E-Wallet', 'Kartu Kredit/Debit'].map((metode) => (
                  <div 
                    key={metode} 
                    className="flex justify-between items-center p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-all"
                  >
                    <span className="font-medium text-gray-700">{metode}</span>
                    <span className="text-gray-400">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={handleGridItemClick} 
                className="w-full bg-[#3ECF4C] hover:bg-[#36b843] text-white font-bold py-3.5 mt-10 rounded-xl transition-all shadow-md"
              >
                Bayar Sekarang
              </button>
            </div>
          </div>

          {/* SISI KANAN: Penawaran Product */}
          <div className="lg:col-span-1">
            <div className="sticky top-10">
              {/* Pastikan di dalam PenawaranProduct stylenya juga rounded-xl dan bg-white */}
              <PenawaranProduct />
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UbahPayments;