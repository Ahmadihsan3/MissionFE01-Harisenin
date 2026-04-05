import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

const MainContentCongrats = () => {
  return (
    <div className="flex flex-col">
      {/* Banner Section */}
      <div className="relative w-full h-[250px] sm:h-[350px] bg-[#93E9E9] overflow-hidden">
        {/* Dekorasi Background Sederhana */}
        <div className="absolute inset-0 opacity-40">
           <svg viewBox="0 0 800 400" className="w-full h-full preserve-3d">
              <path d="M0 200 Q 200 100 400 200 T 800 200 V 400 H 0 Z" fill="#4FD1D1" />
           </svg>
        </div>
        
        {/* Teks CONGRATS */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-6xl sm:text-9xl font-black text-white tracking-tighter drop-shadow-[0_10px_10px_rgba(0,0,0,0.2)]" style={{ WebkitTextStroke: '3px black' }}>
            CONGRATS
          </h1>
        </div>
      </div>

      {/* Stats Section */}
      <div className="p-6 lg:p-10 max-w-4xl">
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800">Tanggal Ujian Akhir:</h2>
          <p className="text-gray-500 text-sm">23 September 2022, 10:20 AM</p>
        </div>

        {/* Skor Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 border rounded-xl overflow-hidden mb-8">
          <div className="p-6 border-r border-b md:border-b-0 flex flex-col items-center justify-center bg-[#30D058] text-white">
            <span className="text-sm font-medium opacity-90">Nilai</span>
            <span className="text-3xl font-black">100</span>
          </div>
          <div className="p-6 border-r border-b md:border-b-0 flex flex-col items-center justify-center bg-white">
            <span className="text-sm font-medium text-gray-400">Soal</span>
            <span className="text-3xl font-black text-gray-800">10</span>
          </div>
          <div className="p-6 border-r flex flex-col items-center justify-center bg-white">
            <span className="text-sm font-medium text-gray-400">Benar</span>
            <div className="flex items-center gap-2">
               <CheckCircle size={20} className="text-[#30D058]" fill="currentColor" fillOpacity={0.2} />
               <span className="text-3xl font-black text-gray-800">10</span>
            </div>
          </div>
          <div className="p-6 flex flex-col items-center justify-center bg-white">
            <span className="text-sm font-medium text-gray-400">Salah</span>
            <div className="flex items-center gap-2">
               <XCircle size={20} className="text-red-500" fill="currentColor" fillOpacity={0.2} />
               <span className="text-3xl font-black text-gray-800">0</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Selesai!</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Pretest sudah selesai dan kami sudah mengetahui progresmu.<br />
            Saatnya memulai kelas!
          </p>
        </div>
      </div>
    </div>
  );
};

export default MainContentCongrats;