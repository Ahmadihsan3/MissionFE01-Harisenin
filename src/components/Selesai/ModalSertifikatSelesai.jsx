import React from 'react';
import { useNavigate } from 'react-router-dom';

const ModalSertifikatSelesai = ({ onClose }) => {
  const navigate = useNavigate();

  const handleAmbilSertifikat = () => {
    // Navigasi ke route /sertifikat
    navigate('/sertifikat');
  };

  return (
    <div className="bg-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-xl border border-gray-100 p-6 w-[340px] animate-in slide-in-from-top-4 duration-300">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-extrabold text-gray-800 text-base">Modul sudah selesai</h4>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <p className="text-[11px] text-gray-500 leading-relaxed mb-6">
        16 dari 16 modul telah selesai, silahkan download sertifikat
      </p>
      <button 
        onClick={handleAmbilSertifikat}
        className="w-full bg-[#4ADE80] hover:bg-[#22C55E] text-white py-3 rounded-lg font-bold text-sm shadow-lg shadow-green-200 transition-all active:scale-95"
      >
        Ambil Sertifikat
      </button>
    </div>
  );
};

export default ModalSertifikatSelesai;