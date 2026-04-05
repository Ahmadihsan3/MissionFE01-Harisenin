import React from 'react';

const NavbarSertifikat = () => (
  <nav className="bg-white px-6 md:px-10 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 z-50">
    {/* Logo */}
    <div className="flex items-center gap-1 cursor-pointer">
      <span className="text-2xl font-bold text-[#FFB01F]">video</span>
      <span className="text-2xl font-bold text-[#2A2D35]">belajar</span>
    </div>

    {/* Menu & Profil */}
    <div className="flex items-center gap-6">
      <button className="text-sm font-semibold text-gray-700 hover:text-[#FFB01F] transition-colors">
        Kategori
      </button>
      <div className="relative">
        <img 
          src="/assets/avatar.png" 
          alt="User Profile" 
          className="w-10 h-10 rounded-full border border-gray-200 object-cover shadow-sm"
        />
        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
      </div>
    </div>
  </nav>
);

export default NavbarSertifikat;