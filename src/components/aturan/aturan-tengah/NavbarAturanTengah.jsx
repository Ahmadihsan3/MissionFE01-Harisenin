import React from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';

const NavbarAturanTengah = () => {
  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white border-b sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <ArrowLeft className="w-5 h-5 cursor-pointer text-gray-600" />
        <h1 className="font-semibold text-gray-700 text-sm md:text-base">
          Foundations of User Experience Design
        </h1>
      </div>
      
      <div className="flex items-center gap-3 md:gap-6">
        <div className="flex items-center gap-2">
          {/* Progress Bar */}
          <div className="w-16 md:w-24 h-2 bg-orange-100 rounded-full overflow-hidden">
            <div className="w-[83%] h-full bg-orange-400"></div>
          </div>
          <span className="text-xs md:text-sm font-bold text-green-500 flex items-center gap-1">
            10/12 <ChevronDown className="w-3 h-3" />
          </span>
        </div>
        {/* Profile Image */}
        <img 
          src="/assets/avatar.png" 
          alt="User Profile" 
          className="w-8 h-8 rounded-full border border-gray-200 object-cover" 
        />
      </div>
    </nav>
  );
};

export default NavbarAturanTengah;