import React from 'react';
import { RotateCcw, CheckCircle, XCircle } from 'lucide-react';

const ContentTryAgain = () => {
  return (
    <div className="flex flex-col">
      {/* Banner Section */}
      <div className="relative w-full h-[200px] md:h-[300px] bg-[#E5C285] flex items-center justify-center overflow-hidden">
        {/* Background Dekoratif (Gurun/Bukit) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#E5C285] to-[#D4A35D]">
          <div className="absolute bottom-0 w-full h-1/2 bg-[#7B4B32] rounded-t-[100%] scale-x-150 translate-y-1/4 translate-x-[-20%]"></div>
          <div className="absolute bottom-0 right-0 w-full h-2/3 bg-[#F2A30F] rounded-t-[100%] scale-x-125 translate-y-1/3 translate-x-[30%]"></div>
        </div>
        
        {/* Teks TRY AGAIN */}
        <h1 className="relative text-5xl md:text-8xl font-black text-white tracking-tighter drop-shadow-lg" 
            style={{ WebkitTextStroke: '2px black' }}>
          TRY AGAIN
        </h1>
      </div>

      {/* Info & Statistik Section */}
      <div className="p-6 lg:p-10 max-w-4xl">
        <div className="mb-6">
          <h2 className="text-sm md:text-base font-bold text-gray-800">Tanggal Ujian Akhir:</h2>
          <p className="text-gray-500 text-xs md:text-sm">23 September 2022, 10:20 AM</p>
        </div>

        {/* Tabel Skor */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-gray-200 rounded-xl overflow-hidden mb-8 shadow-sm">
          <div className="p-5 flex flex-col items-center justify-center bg-[#FF5C35] text-white border-r border-b md:border-b-0">
            <span className="text-[10px] uppercase font-bold opacity-80">Nilai</span>
            <span className="text-3xl font-black leading-none">20</span>
          </div>
          <div className="p-5 flex flex-col items-center justify-center border-r border-b md:border-b-0">
            <span className="text-[10px] uppercase font-bold text-gray-400">Soal</span>
            <span className="text-3xl font-black text-gray-800 leading-none">10</span>
          </div>
          <div className="p-5 flex flex-col items-center justify-center border-r">
            <span className="text-[10px] uppercase font-bold text-gray-400">Benar</span>
            <div className="flex items-center gap-1 text-[#30D058]">
              <CheckCircle size={18} fill="currentColor" fillOpacity={0.1} />
              <span className="text-3xl font-black leading-none">2</span>
            </div>
          </div>
          <div className="p-5 flex flex-col items-center justify-center">
            <span className="text-[10px] uppercase font-bold text-gray-400">Salah</span>
            <div className="flex items-center gap-1 text-[#FF5C35]">
              <XCircle size={18} fill="currentColor" fillOpacity={0.1} />
              <span className="text-3xl font-black leading-none">8</span>
            </div>
          </div>
        </div>

        {/* Pesan Kaki */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800">Sedikit Lagi!</h3>
            <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-2xl">
              Kamu sudah menyelesaikan quiz dengan baik namun nilaimu belum cukup untuk melanjutkan materi.
            </p>
            <p className="text-gray-500 text-xs md:text-sm leading-relaxed mt-2">
              Pelajari kembali modul sebelumnya dan kerjakan kembali quiz ini!
            </p>
          </div>

          <button className="flex items-center gap-2 px-6 py-2 border border-[#30D058] text-[#30D058] rounded-lg text-sm font-bold hover:bg-green-50 transition-colors">
            <RotateCcw size={16} />
            Ulangi Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentTryAgain;