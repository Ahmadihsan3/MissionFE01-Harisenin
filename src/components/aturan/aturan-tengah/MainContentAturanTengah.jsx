import React from 'react';
import { useNavigate } from 'react-router-dom';

const MainContentAturanTengah = () => {
  const navigate = useNavigate();
  
  const Aturanakhir = () => {
      navigate('/Aturanakhir'); // Arahkan ke halaman Product
  };
  return (
    <div className="flex-1 bg-white">
      {/* Banner - Sekarang Menggunakan Image */}
      <div className="w-full">
        <img 
          src="/assets/RulesAturan.png" 
          alt="Rules Banner" 
          className="w-full h-auto object-cover border-b"
        />
      </div>

      {/* Text Content */}
      <div className="p-6 md:p-10 max-w-3xl">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Aturan</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Kerjakan pretest dengan sebaik mungkin untuk mengukur pemahaman awalmu terkait materi yang akan kamu pelajari.
        </p>
        
        <div className="text-sm text-gray-500 space-y-1 mb-8">
          <p>Syarat Nilai Kelulusan: -</p>
          <p>Durasi Ujian: 5 Menit</p>
        </div>

        <p className="text-sm text-gray-500 mb-6 italic">
          Jangan khawatir, total skor tidak akan mempengaruhi kelulusan dan penilaian akhirmu dalam rangkaian kelas ini.
        </p>

        <button className="px-8 py-2.5 bg-[#2ecc71] text-white font-bold rounded-md hover:bg-green-600 transition-colors" onClick={Aturanakhir}>
          Mulai Pre-Test
        </button>
      </div>
    </div>
  );
};

export default MainContentAturanTengah;