import React from 'react';
import NavbarAturanTengah from './NavbarAturanTengah';
import SidebarAturanTengah from './SidebarAturanTengah';
import MainContentAturanTengah from './MainContentAturanTengah';
import BottomNavAturanTengah from './BottomNavAturanTengah'; // Import di sini

const LayoutAturanTengah = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 font-sans">
      <NavbarAturanTengah />
      
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        <MainContentAturanTengah />
        <SidebarAturanTengah />
      </div>

      <BottomNavAturanTengah /> {/* Panggil komponen di sini */}
    </div>
  );
};

export default LayoutAturanTengah;