import React from 'react';
import { ArrowLeft } from 'lucide-react';

const NavbarAturanAwal = () => {
  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white border-b sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <ArrowLeft className="w-5 h-5 cursor-pointer" />
        <h1 className="font-semibold text-gray-700">Foundations of User Experience Design</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-24 h-2 bg-orange-100 rounded-full overflow-hidden">
            <div className="w-[83%] h-full bg-orange-400"></div>
          </div>
          <span className="text-sm font-medium text-green-600">10/12</span>
        </div>
        <img src="/assets/avatar.png" alt="Avatar" className="w-8 h-8 rounded-full border" />
      </div>
    </nav>
  );
};

export default NavbarAturanAwal;