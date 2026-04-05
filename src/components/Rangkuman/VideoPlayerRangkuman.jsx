import React from 'react';

const VideoPlayerRangkuman = () => {
  return (
    /* 1. Background Abu-abu Terang Paling Luar (Full Width) */
    <div className="w-full bg-[#F3F5F7]">
      
      {/* 2. Container Utama Video 
         - bg-black: Membuat efek hitam di kanan-kiri video.
         - mx-auto: Menjaga posisi tetap di tengah.
         - px-2 md:px-10: Memberikan jarak hitam yang 'pas' di samping video.
      */}
      <div className="w-full mx-auto bg-[#1a1a1a] md:px-12 py-0 flex items-center justify-center shadow-sm">
        
        {/* 3. Player Video 
           - aspect-video: Menjaga rasio 16:9.
           - bg-[#333333]: Warna area video utama.
        */}
        <div className="relative w-full aspect-video bg-[#333333] flex items-center justify-center group overflow-hidden">
          
          {/* Tombol Play Lingkaran Putih */}
          <button className="relative z-10 w-16 h-16 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-105 active:scale-95 group-hover:bg-gray-100">
            {/* Play Icon Segitiga Hitam */}
            <div className="w-0 h-0 border-t-[12px] md:border-t-[18px] border-t-transparent border-l-[20px] md:border-l-[30px] border-l-[#333333] border-b-[12px] md:border-b-[18px] border-b-transparent ml-2"></div>
          </button>

          {/* Overlay Gelap di atas video (Vignette Effect) */}
          <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>
          
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerRangkuman;