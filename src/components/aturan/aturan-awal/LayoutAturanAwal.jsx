import React from 'react';
import NavbarAturanAwal from './NavbarAturanAwal';
import SidebarAturanAwal from './SidebarAturanAwal';
import MainContentAturanAwal from './MainContentAturanAwal';
import BottomNavAturanAwal from './BottomNavAturanAwal'; // Import di sini

const LayoutAturanAwal = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 font-sans">
      <NavbarAturanAwal />
      
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        <MainContentAturanAwal />
        <SidebarAturanAwal />
      </div>

      <BottomNavAturanAwal /> {/* Panggil komponen di sini */}
    </div>
  );
};

export default LayoutAturanAwal;