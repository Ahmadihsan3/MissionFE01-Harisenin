import React from 'react';

const ResultCardSelesai = () => {
  // Data statistik hasil pretest
  const stats = [
    { 
      label: 'Nilai', 
      value: '100', 
      bgColor: 'bg-[#FDBA74]', // Warna oranye muda/peach
      textColor: 'text-white' 
    },
    { 
      label: 'Soal', 
      value: '10', 
      bgColor: 'bg-white', 
      textColor: 'text-gray-700' 
    },
    { 
      label: 'Benar', 
      value: '10', 
      bgColor: 'bg-white', 
      textColor: 'text-gray-700',
      icon: (
        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )
    },
    { 
      label: 'Salah', 
      value: '0', 
      bgColor: 'bg-white', 
      textColor: 'text-gray-700',
      icon: (
        <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
          <svg className="w-3 h-3 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
      )
    },
  ];

  return (
    <div className="w-full max-w-3xl">
      {/* Bagian Tanggal */}
      <div className="mb-6">
        <h4 className="text-gray-800 font-bold text-base mb-1">Tanggal Pretest:</h4>
        <p className="text-gray-400 text-sm font-medium">23 SEPTEMBER 2022, 10:20 AM</p>
      </div>

      {/* Grid Kartu Hasil */}
      <div className="flex w-full border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        {stats.map((item, index) => (
          <div 
            key={index} 
            className={`flex-1 flex flex-col p-4 md:p-6 border-r last:border-r-0 border-gray-100 ${item.bgColor}`}
          >
            <span className={`text-[10px] md:text-xs font-bold uppercase mb-2 ${item.textColor === 'text-white' ? 'text-white/80' : 'text-gray-400'}`}>
              {item.label}
            </span>
            
            <div className="flex items-center gap-2">
              {item.icon && item.icon}
              <span className={`text-xl md:text-3xl font-black ${item.textColor}`}>
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultCardSelesai;