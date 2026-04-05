import React from 'react';
import { Play, Star } from 'lucide-react';

const VideosList = () => {
  return (
    <div className="flex-1">
      {/* Container Video */}
      <div className="aspect-video bg-[#2d2d2d] relative flex items-center justify-center group">
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-105 transition-transform">
            <Play fill="black" size={24} className="ml-1" />
          </div>
        </div>

        {/* Modal Pop-up Sertifikat */}
        <div className="absolute top-6 right-6 bg-white p-5 rounded-xl shadow-2xl w-64 border border-gray-100 animate-in fade-in zoom-in duration-300">
          <h4 className="text-sm font-bold text-gray-800">25% Modul Telah Selesai</h4>
          <p className="text-[10px] text-gray-500 mt-1 mb-4 leading-relaxed">
            Selesaikan Semua Modul Untuk Mendapatkan Sertifikat
          </p>
          <button className="w-full bg-gray-200 text-gray-400 py-2.5 rounded-lg text-[11px] font-extrabold cursor-not-allowed uppercase tracking-wider">
            Ambil Sertifikat
          </button>
        </div>
      </div>

      {/* Info Detail Video */}
      <div className="p-8 bg-white">
        <h1 className="text-2xl font-bold text-gray-800">Praktikkan Skill dengan Technical Book</h1>
        <p className="text-gray-500 text-sm mt-2 mb-8 max-w-2xl">
          Pelajari dan praktikkan skill teknis dalam berbagai industri dengan Technical Book Riselearn
        </p>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-100 overflow-hidden shadow-sm">
            <img src="assets/avatar-grid8.png" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h4 className="text-base font-bold text-gray-800">Jenna Ortega</h4>
            <p className="text-xs text-gray-400 uppercase tracking-wide">
              Senior Accountant di <span className="font-bold text-gray-600">Gojek</span>
            </p>
          </div>
          <div className="flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-full">
            {[1, 2, 3].map((i) => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}
            <Star size={14} className="text-gray-200" />
            <span className="text-xs font-bold text-gray-400 ml-1">3.5 (86)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideosList;