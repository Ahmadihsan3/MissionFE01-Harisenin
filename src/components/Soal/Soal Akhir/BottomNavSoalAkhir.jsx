import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BottomNavSoalAkhir = () => {
  return (
    <footer className="bg-[#4ade80] text-white px-4 md:px-6 py-4 flex justify-between items-center z-50">
      <div className="flex items-center gap-2 cursor-pointer hover:bg-white/10 p-1 rounded transition-all">
        <ChevronLeft className="w-5 h-5" />
        <span className="hidden md:inline font-semibold text-xs lg:text-sm">
          Foundations of User Experience Design
        </span>
      </div>

      <div className="flex items-center gap-2 cursor-pointer hover:bg-white/10 p-1 rounded transition-all text-right">
        <span className="hidden md:inline font-semibold text-xs lg:text-sm">
          Foundations of User Experience Design
        </span>
        <ChevronRight className="w-5 h-5" />
      </div>
    </footer>
  );
};

export default BottomNavSoalAkhir;