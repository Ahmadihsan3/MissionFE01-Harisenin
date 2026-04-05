import React from 'react';
import { useNavigate } from 'react-router-dom';

const LeftSidebarSoalTengah = () => {
  const navigate = useNavigate();
  const totalQuestions = 10;
  const currentQuestionIndex = 4; // Pertanyaan 5 aktif

  const handlePageChange = (index) => {
    if (index === 0) {
      navigate('/soal-awal');
    } else if (index === 9) {
      // Jika klik nomor 10, pindah ke LayoutSoalAkhir
      navigate('/soalAkhir');
    }
    // Tambahkan navigasi lain jika diperlukan
  };

  return (
    <aside className="w-full lg:w-64 bg-white border-r h-auto lg:h-full lg:overflow-y-auto p-4 flex flex-col gap-6">
      <h2 className="font-bold text-gray-800 text-sm">List Soal</h2>
      
      <div className="grid grid-cols-5 gap-3 md:gap-4 lg:gap-3">
        {Array.from({ length: totalQuestions }, (_, index) => {
          const isCompleted = index < currentQuestionIndex;
          const isActive = index === currentQuestionIndex;

          return (
            <div
              key={index}
              onClick={() => handlePageChange(index)}
              className={`relative flex items-center justify-center p-3 text-xs md:text-sm font-bold rounded-md border aspect-square cursor-pointer transition-all ${
                isActive
                  ? 'bg-orange-50 text-orange-700 border-orange-400 shadow-md'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {isCompleted && (
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[16px] border-t-orange-400 border-l-[16px] border-l-transparent rounded-tr-[4px]" />
              )}
              {index + 1}
            </div>
          );
        })}
      </div>

      <div className="bg-sky-50 border border-sky-100 rounded-md p-3 text-sky-800 text-[11px] leading-relaxed shadow-sm">
        Selesaikan semua soal untuk mengakhiri quiz
      </div>
    </aside>
  );
};

export default LeftSidebarSoalTengah;