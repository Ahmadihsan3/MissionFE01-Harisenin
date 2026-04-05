// submit/ModalSubmit.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import navigate

const ModalSubmit = ({ onClose }) => {
  const navigate = useNavigate(); // 2. Inisialisasi

  const handleSelesai = () => {
    onClose(); // Tutup modal terlebih dahulu
    navigate('/congrats'); // 3. Arahkan ke rute congrats
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" 
        onClick={onClose} 
      />
      
      {/* Box Modal */}
      <div className="relative bg-white rounded-[24px] p-8 max-w-[440px] w-full shadow-2xl z-10 text-center flex flex-col items-center">
        <div className="mb-8 mt-2">
          <img 
            src="assets/logosubmit.png" 
            alt="Illustration" 
            className="w-56 h-auto object-contain"
          />
        </div>

        <h3 className="text-[18px] font-extrabold text-gray-900 mb-2">
          Selesaikan Quiz
        </h3>
        
        <p className="text-gray-500 text-[13px] mb-8 leading-relaxed">
          Apakah kamu yakin untuk menyelesaikan quiz ini?
        </p>
        
        <div className="flex gap-4 w-full">
          <button 
            onClick={onClose} 
            className="flex-1 py-3 border border-[#30D058] text-[#30D058] font-bold rounded-[14px] hover:bg-green-50 transition-all text-sm"
          >
            Batal
          </button>
          
          {/* 4. Tambahkan onClick handleSelesai */}
          <button 
            onClick={handleSelesai}
            className="flex-1 py-3 bg-[#30D058] text-white font-bold rounded-[14px] hover:bg-[#28b84d] transition-all text-sm shadow-md"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalSubmit;