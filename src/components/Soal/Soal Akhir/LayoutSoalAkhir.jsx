import React, { useState } from 'react';
import NavbarSoalAkhir from './NavbarSoalAkhir';
import LeftSidebarSoalAkhir from './LeftSidebarSoalAkhir';
import SidebarSoalAkhir from './SidebarSoalAkhir';
import MainContentSoalAkhir from './MainContentSoalAkhir';
import BottomNavSoalAkhir from './BottomNavSoalAkhir';
import ModalSubmit from '../submit/ModalSubmit'; // Import modal dari folder submit

const LayoutSoalAkhir = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col relative">
      <NavbarSoalAkhir />
      
      <div className="flex flex-1">
        <LeftSidebarSoalAkhir />
        
        {/* Masukkan fungsi untuk mengubah state ke true */}
        <MainContentSoalAkhir onFinish={() => setIsModalOpen(true)} />
        
        <SidebarSoalAkhir />
      </div>

      <BottomNavSoalAkhir />

      {/* Modal muncul di atas layout saat isModalOpen === true */}
      {isModalOpen && (
        <ModalSubmit onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  );
};

export default LayoutSoalAkhir;