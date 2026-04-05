import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, FileText, ChevronUp, ChevronDown, Star } from 'lucide-react';

const SidebarCongrats = () => {
  const navigate = useNavigate();

  const modules = [
    { label: 'Video: Introduction to HR', time: '12 Menit', done: true },
    { label: 'Video: Introduction to HR', time: '12 Menit', done: true },
    { label: 'Video: Introduction to HR', time: '12 Menit', done: true },
    { label: 'Video: Introduction to HR', time: '12 Menit', done: true },
    { label: 'Video: Introduction to HR', time: '12 Menit', done: true },
    { label: 'Rangkuman: Introduction to HR', time: '12 Menit', done: true },
    { label: 'Quiz: Introduction to HR', time: '10 Pertanyaan', active: true },
  ];

  return (
    <div className="flex flex-col h-full bg-[#F9F9F9] font-sans">
      <div className="p-5 flex-1 overflow-y-auto">
        <h3 className="font-bold text-gray-700 mb-6 text-lg text-left">Daftar Modul</h3>
        
        {/* Accordion Header */}
        <div className="mb-4">
          <div className="flex items-center justify-between p-4 bg-white rounded-t-xl border-x border-t border-gray-200">
            <span className="font-bold text-sm text-gray-800">Introduction to HR</span>
            <ChevronUp size={20} className="text-gray-600" />
          </div>
          
          {/* List Items */}
          <div className="border-x border-b border-gray-200 rounded-b-xl bg-white overflow-hidden">
            {modules.map((item, index) => (
              <div 
                key={index} 
                className={`p-4 flex gap-4 items-start border-b border-gray-50 last:border-0 ${
                  item.active ? 'bg-[#EEFBF3]' : ''
                }`}
              >
                <div className="mt-0.5">
                  {item.active ? (
                    <FileText size={20} className="text-gray-700" />
                  ) : (
                    <CheckCircle2 size={20} className="text-[#30D058] fill-[#30D058]/10" />
                  )}
                </div>
                <div className="flex flex-col items-start">
                  <span className={`text-[13px] font-semibold leading-tight text-left ${
                    item.active ? 'text-gray-800' : 'text-gray-600'
                  }`}>
                    {item.label}
                  </span>
                  <span className="text-[11px] text-gray-400 mt-1">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closed Accordion Example */}
        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 mb-4">
          <span className="font-bold text-sm text-gray-800">Introduction to HR</span>
          <ChevronDown size={20} className="text-gray-600" />
        </div>
      </div>

      {/* Tombol Beri Review - Warna disesuaikan dengan Mockup */}
      <div className="p-0 sticky bottom-0">
        <button 
          onClick={() => navigate('/review')} 
          className="w-full flex items-center justify-start px-6 gap-3 py-4 bg-[#B88E45] text-white text-sm font-bold transition-all hover:bg-[#a07b3a]"
        >
          <Star size={18} /> Beri Review & Rating
        </button>
      </div>
    </div>
  );
};

export default SidebarCongrats;