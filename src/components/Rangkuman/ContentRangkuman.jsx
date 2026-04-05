import React from 'react';
import { useNavigate } from 'react-router-dom';

const ContentRangkuman = () => {
  const navigate = useNavigate();

  const handleDownload = () => {
    // Di sini kamu bisa menambahkan logika download file jika ada
    // Setelah itu, arahkan user ke halaman selesai
    navigate('/selesai');
  };

  return (
    /* Background FULL ABU-ABU sesuai permintaan sebelumnya */
    <div className="w-full bg-[#F3F5F7] px-8 md:px-14 py-12 md:py-16">
      <h2 className="text-2xl font-bold text-[#1f2937] mb-3">
        Download Rangkuman Modul
      </h2>
      <p className="text-gray-500 mb-8 max-w-2xl">
        Silakan download rangkuman modul dari materi yang telah kamu pelajari
      </p>
      
      <button 
        onClick={handleDownload}
        className="inline-flex items-center gap-2 px-6 py-2.5 border-2 border-green-500 text-green-600 rounded-lg font-bold hover:bg-green-50 transition-all active:scale-95 bg-white shadow-sm"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
          <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Download Rangkuman
      </button>
    </div>
  );
};

export default ContentRangkuman;