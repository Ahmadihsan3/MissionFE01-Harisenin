import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BottomNavAturanAwal = () => {
  return (
    <footer className="bg-[#4ade80] text-white px-6 py-4 flex justify-between items-center z-50">
      {/* Tombol Sebelumnya */}
      <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
        <ChevronLeft className="w-5 h-5" />
        <span className="hidden md:inline font-semibold text-sm">
          Foundations of User Experience Design
        </span>
      </div>

      {/* Tombol Selanjutnya */}
      <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity text-right">
        <span className="hidden md:inline font-semibold text-sm">
          Foundations of User Experience Design
        </span>
        <ChevronRight className="w-5 h-5" />
      </div>
    </footer>
  );
};

export default BottomNavAturanAwal;