import React from 'react';

const SidebarSelesai = () => {
  const items = [
    { title: 'Video: Introduction to HR', time: '12 Menit', done: true },
    { title: 'Video: Introduction to HR', time: '12 Menit', done: true },
    { title: 'Video: Introduction to HR', time: '12 Menit', done: true },
    { title: 'Rangkuman: Introduction to HR', time: '12 Menit', done: true },
    { title: 'Quiz: Introduction to HR', time: '10 Pertanyaan', done: true },
    { title: 'Ujian Akhir: Introduction to HR', time: '10 Pertanyaan', active: true },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 font-bold border-b">Daftar Modul</div>
      
      {/* Accordion Menu */}
      <div className="p-4 bg-gray-50 flex justify-between items-center border-b text-gray-400">
        <span className="font-bold">Introduction to HR</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
      </div>
      <div className="p-4 bg-white flex justify-between items-center border-b">
        <span className="font-bold text-gray-800">Introduction to HR</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 15l7-7 7 7" /></svg>
      </div>

      {/* List Modul */}
      <div className="flex-grow overflow-y-auto">
        {items.map((item, index) => (
          <div key={index} className={`p-4 border-b flex items-start gap-3 transition-colors ${item.active ? 'bg-green-50 border-green-500 border-l-4' : ''}`}>
            <div className={`mt-1 ${item.done ? 'text-green-500' : item.active ? 'text-gray-700' : 'text-gray-400'}`}>
              <svg className="w-5 h-5" fill={item.done ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className={`font-semibold text-xs ${item.active ? 'text-green-800' : 'text-gray-700'}`}>{item.title}</p>
              <p className="text-[10px] text-gray-400">{item.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Sticky Bottom Sidebar */}
      <div className="mt-auto">
        <div className="p-4 bg-gray-50 border-t flex justify-between items-center text-gray-500">
          <span className="font-bold">Introduction to HR</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
        </div>
        <button className="w-full p-4 bg-orange-400 text-white font-bold flex items-center justify-center gap-2 hover:bg-orange-500 transition-colors">
          <span className="text-lg">☆</span> Beri Review & Rating
        </button>
      </div>
    </div>
  );
};

export default SidebarSelesai;