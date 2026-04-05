import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';

// Terima props onFinish dari Layout
const MainContentSoalAkhir = ({ onFinish }) => {
  const navigate = useNavigate();
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const choices = [
    { text: 'Memikirkan tentang default *' },
    { text: 'Mempertimbangkan page layout berdasarkan suatu tujuan tertentu' },
    { text: 'Memastikan bahwa sistem berjalan sesuai dengan apa yang terjadi saat itu juga' },
    { text: 'Menciptakan konsistensi dan menggunakan elemen UI umum' },
  ];

  return (
    <div className="flex-1 bg-white p-5 md:p-10 flex flex-col justify-between min-h-[500px]">
      <div className="max-w-3xl mx-auto w-full">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Pertanyaan 10</h2>
        <p className="text-gray-600 mb-8 leading-relaxed text-sm">
          Memikirkan dan mengantisipasi secara teliti adanya user secara tidak sengaja mengotak-atik konfigurasi...
        </p>

        <div className="space-y-4 mb-10">
          {choices.map((choice, index) => (
            <div
              key={index}
              onClick={() => setSelectedAnswer(index)}
              className={`flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedAnswer === index ? 'border-green-500 bg-green-50' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center ${
                selectedAnswer === index ? 'border-green-500' : 'border-gray-300'
              }`}>
                {selectedAnswer === index && <div className="w-2.5 h-2.5 rounded-full bg-green-500" />}
              </div>
              <p className="text-sm text-gray-700">{choice.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto w-full flex justify-between gap-4 mt-10">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-6 py-2.5 bg-white text-green-500 font-bold rounded-lg border border-green-500 text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Sebelumnya
        </button>

        {/* Panggil onFinish yang akan membuka modal di Layout */}
        <button 
          onClick={onFinish} 
          className="flex items-center gap-2 px-10 py-2.5 bg-orange-400 text-white font-bold rounded-lg hover:bg-orange-500 transition-colors shadow-sm text-sm"
        >
          Selesaikan <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default MainContentSoalAkhir;