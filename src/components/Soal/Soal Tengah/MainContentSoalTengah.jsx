import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const MainContentSoalTengah = () => {
  // State untuk melacak jawaban yang dipilih
  const [selectedAnswer, setSelectedAnswer] = useState(0); // 0 artinya pilihan pertama, dst. -1 untuk tidak dipilih

  const choices = [
    { text: 'Memikirkan tentang default *' },
    { text: 'Mempertimbangkan page layout berdasarkan suatu tujuan tertentu' },
    { text: 'Memastikan bahwa sistem berjalan sesuai dengan apa yang terjadi saat itu juga' },
    { text: 'Menciptakan konsistensi dan menggunakan elemen UI umum' },
  ];

  return (
    <div className="flex-1 bg-white p-6 md:p-10 flex flex-col justify-between">
      {/* Pertanyaan dan Pilihan */}
      <div className="max-w-3xl mx-auto w-full">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Pertanyaan 5</h2>
        <p className="text-gray-600 mb-8 leading-relaxed text-sm">
          Memikirkan dan mengantisipasi secara teliti adanya user secara tidak sengaja mengutak-atik konfigurasi, namun dapat diatasi dengan membuat default yang mengurangi kepanikan pada user adalah pengertian dari ...
        </p>

        {/* Daftar Pilihan Jawaban */}
        <div className="space-y-4 mb-10">
          {choices.map((choice, index) => (
            <div
              key={index}
              onClick={() => setSelectedAnswer(index)} // Update state saat diklik
              className={`flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedAnswer === index
                  ? 'border-green-500 bg-green-50' // Style untuk jawaban terpilih
                  : 'border-gray-200 hover:border-gray-300' // Style default
              }`}
            >
              {/* Custom Radio Button */}
              <div
                className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center ${
                  selectedAnswer === index
                    ? 'border-green-500' // Ring hijau saat terpilih
                    : 'border-gray-300' // Ring abu saat tidak terpilih
                }`}
              >
                {selectedAnswer === index && (
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" /> // Titik hijau saat terpilih
                )}
              </div>
              
              {/* Teks Jawaban */}
              <p
                className={`text-sm flex-1 ${
                  selectedAnswer === index ? 'text-green-800' : 'text-gray-700'
                }`}
              >
                {choice.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Tombol Navigasi Soal di Bagian Bawah */}
      <div className="max-w-3xl mx-auto w-full flex justify-between gap-4 mt-10">
        {/* Tombol Sebelumnya - Disabled */}
        <button className="flex items-center gap-2 px-6 py-2.5 bg-gray-100 text-gray-400 font-bold rounded-lg border border-gray-200 cursor-not-allowed text-sm">
          <ArrowLeft className="w-4 h-4" />
          Sebelumnya
        </button>

        {/* Tombol Selanjutnya - Active */}
        <button className="flex items-center gap-2 px-6 py-2.5 bg-[#4ade80] text-white font-bold rounded-lg hover:bg-green-500 transition-colors shadow-sm text-sm">
          Selanjutnya
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default MainContentSoalTengah;