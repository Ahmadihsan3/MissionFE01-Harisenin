import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import navigate

const LeftSidebarSoalAwal = () => {
  const navigate = useNavigate();
  const totalQuestions = 10;
  const currentQuestionIndex = 0; // Index 0 adalah Pertanyaan 1

  const handlePageChange = (index) => {
    // Jika user klik nomor 5 (index 4)
    if (index === 4) {
      navigate('/soalTengah'); // Sesuaikan path ini dengan route di App.js kamu
    } else if (index === 0) {
      navigate('/soal-awal');
    }
    // Tambahkan logika navigasi lain jika diperlukan
  };

  return (
    <aside className="w-full lg:w-64 bg-white border-r h-full overflow-y-auto p-4 flex flex-col gap-6">
      <h2 className="font-bold text-gray-800 text-sm">List Soal</h2>
      
      <div className="grid grid-cols-5 gap-2.5">
        {Array.from({ length: totalQuestions }, (_, index) => (
          <div
            key={index}
            onClick={() => handlePageChange(index)} // Tambahkan event click
            className={`flex items-center justify-center p-3 text-xs font-bold rounded-md border aspect-square cursor-pointer transition-colors ${
              currentQuestionIndex === index
                ? 'bg-red-100 text-red-700 border-red-300 shadow-inner'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
            }`}
          >
            {index + 1}
          </div>
        ))}
      </div>

      <div className="bg-sky-50 border border-sky-100 rounded-md p-3 text-sky-800 text-[11px] leading-relaxed shadow-sm">
        Selesaikan semua soal untuk mengakhiri quiz
      </div>
    </aside>
  );
};

export default LeftSidebarSoalAwal;