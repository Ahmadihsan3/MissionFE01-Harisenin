import React from 'react';
import { PlayCircle, FileText, HelpCircle, ChevronDown, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SidebarVideos = () => {
  const navigate = useNavigate();
    
  const aturanAwal = () => {
      navigate('/aturanAwal'); // Arahkan ke halaman Product
  };
  return (
    <aside className="w-full lg:w-80 border-l border-gray-100 flex flex-col bg-white h-fit lg:h-[calc(100vh-64px)] sticky top-16">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
        <span className="font-bold text-sm text-gray-800">Introduction to HR</span>
        <ChevronDown size={16} className="text-gray-400" />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Item Aktif */}
        <div className="p-4 bg-green-50 border-b border-green-100 flex items-start gap-3">
          <PlayCircle size={18} className="text-gray-600 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-gray-700">Video: Introduction to HR</p>
            <p className="text-[11px] text-gray-400">12 Menit</p>
          </div>
        </div>

        {/* Item List Lainnya */}
        {[1, 2].map((i) => (
          <div key={i} className="p-4 border-b border-gray-50 flex items-start gap-3 hover:bg-gray-50 cursor-pointer">
            <PlayCircle size={18} className="text-gray-400 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-600">Video: Introduction to HR</p>
              <p className="text-[11px] text-gray-400">12 Menit</p>
            </div>
          </div>
        ))}

        <div className="p-4 border-b border-gray-50 flex items-start gap-3">
          <FileText size={18} className="text-gray-400 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-600" onClick={aturanAwal}>
              Rangkuman: Introduction to HR
            </p>
            <p className="text-[11px] text-gray-400">12 Menit</p>
          </div>
        </div>

        <div className="p-4 border-b border-gray-50 flex items-start gap-3">
          <HelpCircle size={18} className="text-gray-400 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-600">Quiz: Introduction to HR</p>
            <p className="text-[11px] text-gray-400">10 Pertanyaan</p>
          </div>
        </div>
      </div>

      {/* Tombol Rating di bawah Sidebar */}
      <div className="p-4 bg-white border-t border-gray-100">
        <button className="w-full bg-orange-400 hover:bg-orange-500 text-white py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-all">
          <Star size={16} className="fill-white" />
          Beri Review & Rating
        </button>
      </div>
    </aside>
  );
};

export default SidebarVideos;