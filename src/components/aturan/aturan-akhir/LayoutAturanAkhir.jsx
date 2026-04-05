import React from 'react';
import NavbarAturanAkhir from './NavbarAturanAkhir';
import SidebarAturanAkhir from './SidebarAturanAkhir';
import MainContentAturanAkhir from './MainContentAturanAkhir';
import BottomNavAturanAkhir from './BottomNavAturanAkhir'; // Import di sini

const LayoutAturanAkhir = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 font-sans">
      <NavbarAturanAkhir />
      
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        <MainContentAturanAkhir />
        <SidebarAturanAkhir />
      </div>

      <BottomNavAturanAkhir /> {/* Panggil komponen di sini */}
    </div>
  );
};

export default LayoutAturanAkhir;