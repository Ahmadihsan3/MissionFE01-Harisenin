import React from 'react';

const NavbarRangkuman = () => {
  return (
    <nav className="flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Bagian Kiri: Back & Title */}
      <div className="flex items-center gap-3">
        <button className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-sm md:text-base font-semibold text-gray-700 truncate max-w-[200px] md:max-w-none">
          Foundations of User Experience Design
        </h1>
      </div>

      {/* Bagian Kanan: Progress & Profile */}
      <div className="flex items-center gap-4">
        {/* Progress Bar (Hidden on extra small screens) */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="w-24 md:w-32 h-2.5 bg-orange-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-orange-400 rounded-full" 
              style={{ width: '83%' }} // Simuasi 10/12
            ></div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-bold text-green-600">10/12</span>
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* User Profile */}
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" 
            alt="User Profile" 
            className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover border border-gray-200"
          />
        </div>
      </div>
    </nav>
  );
};

export default NavbarRangkuman;