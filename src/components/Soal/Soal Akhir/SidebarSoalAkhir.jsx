import React from 'react';
import { FileText, CheckCircle, ChevronUp, ChevronDown, Star } from 'lucide-react';

const SidebarSoalAkhir = () => {
  const modules = [
    { title: 'Video: Introduction to HR', detail: '12 Menit', completed: true },
    { title: 'Video: Introduction to HR', detail: '12 Menit', completed: true },
    { title: 'Video: Introduction to HR', detail: '12 Menit', completed: true },
    { title: 'Video: Introduction to HR', detail: '12 Menit', completed: true },
    { title: 'Video: Introduction to HR', detail: '12 Menit', completed: true },
    { title: 'Rangkuman: Introduction to HR', detail: '12 Menit', completed: true },
    { title: 'Quiz: Introduction to HR', detail: '10 Pertanyaan', active: true, completed: false },
  ];

  return (
    <aside className="w-full lg:w-80 bg-white border-l h-full flex flex-col justify-between">
      <div>
        <div className="p-4 border-b">
          <h2 className="font-bold text-gray-800">Daftar Modul</h2>
        </div>
        
        <div className="border-b">
          <button className="w-full flex justify-between items-center p-4 bg-gray-50 font-semibold text-sm">
            Introduction to HR <ChevronUp className="w-4 h-4" />
          </button>
          <div className="p-3 space-y-2">
            {modules.map((item, idx) => (
              <div 
                key={idx} 
                className={`flex items-start gap-3 p-3 rounded-lg border transition-colors 
                  ${item.active ? 'border-green-500 bg-green-50' : 'border-transparent'}`}
              >
                {item.completed ? (
                  <CheckCircle className="w-5 h-5 text-[#4ade80]" />
                ) : (
                  <FileText className={`w-5 h-5 ${item.active ? 'text-green-500' : 'text-gray-400'}`} />
                )}
                <div>
                  <p className={`text-xs font-bold ${item.completed ? 'text-gray-500' : 'text-gray-700'}`}>{item.title}</p>
                  <p className="text-[10px] text-gray-500">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-b">
          <button className="w-full flex justify-between items-center p-4 font-semibold text-sm text-gray-600">
            Introduction to HR <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      <button className="w-full flex items-center justify-center gap-2 p-4 bg-orange-400 text-white font-bold text-sm">
        <Star className="w-4 h-4 fill-white" /> Beri Review & Rating
      </button>
    </aside>
  );
};

export default SidebarSoalAkhir;