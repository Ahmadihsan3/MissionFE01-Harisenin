import React from 'react';
import { CheckCircle2, FileText, ChevronUp, ChevronDown, Star } from 'lucide-react';

const SidebarTryAgain = () => {
  const modules = [
    { label: 'Video: Introduction to HR', time: '12 Menit', status: 'done' },
    { label: 'Video: Introduction to HR', time: '12 Menit', status: 'done' },
    { label: 'Video: Introduction to HR', time: '12 Menit', status: 'done' },
    { label: 'Video: Introduction to HR', time: '12 Menit', status: 'done' },
    { label: 'Rangkuman: Introduction to HR', time: '12 Menit', status: 'done' },
    { label: 'Quiz: Introduction to HR', time: '10 Pertanyaan', status: 'done' },
    { label: 'Ujian Akhir: Introduction to HR', time: '10 Pertanyaan', status: 'active' },
  ];

  return (
    <div className="p-4 flex flex-col h-full bg-white">
      <h3 className="font-bold text-gray-800 mb-4 text-sm px-2">Daftar Modul</h3>
      
      {/* Accordion List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-gray-400 px-2 cursor-pointer hover:text-gray-600">
          <span>Introduction to HR</span>
          <ChevronDown size={14} />
        </div>

        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
          <div className="bg-gray-50 p-3 flex justify-between items-center border-b border-gray-100">
            <span className="text-xs font-bold text-gray-800">Introduction to HR</span>
            <ChevronUp size={16} className="text-gray-500" />
          </div>
          
          <div className="divide-y divide-gray-50">
            {modules.map((m, i) => (
              <div key={i} className={`p-3 flex gap-3 items-start ${m.status === 'active' ? 'bg-[#EEFBF3] border-l-4 border-[#30D058]' : 'bg-white'}`}>
                {m.status === 'done' ? (
                  <CheckCircle2 size={16} className="text-[#30D058] mt-0.5 shrink-0" />
                ) : (
                  <FileText size={16} className="text-gray-700 mt-0.5 shrink-0" />
                )}
                <div>
                  <p className="text-[11px] font-bold text-gray-800 leading-tight">{m.label}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{m.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tombol Review */}
      <div className="mt-6 mb-16 lg:mb-4 px-2">
        <button className="w-full flex items-center justify-center gap-2 py-3 bg-[#F9A825] text-white rounded-lg text-xs font-bold hover:bg-[#e0961d] transition-shadow">
          <Star size={14} fill="currentColor" />
          Beri Review & Rating
        </button>
      </div>
    </div>
  );
};

export default SidebarTryAgain;