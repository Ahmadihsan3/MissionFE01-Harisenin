import React from 'react';
import NavbarSoalTengah from './NavbarSoalTengah';
import BottomNavSoalTengah from './BottomNavSoalTengah';
import LeftSidebarSoalTengah from './LeftSidebarSoalTengah';
import MainContentSoalTengah from './MainContentSoalTengah';
import SidebarSoalTengah from './SidebarSoalTengah';

const LayoutSoalTengah = () => {
  return (
    // min-h-screen agar halaman bisa memanjang ke bawah saat mobile
    <div className="flex flex-col min-h-screen lg:h-screen bg-gray-100 font-sans">
      <NavbarSoalTengah />
      
      {/* Container Utama */}
      <div className="flex flex-col lg:flex-row flex-1 lg:overflow-hidden">
        
        {/* Sidebar Kiri (List Soal) */}
        {/* Di mobile, kita beri h-auto agar tingginya mengikuti jumlah kotak soal */}
        <div className="w-full lg:w-64 bg-white border-b lg:border-r h-auto lg:h-full lg:overflow-y-auto">
          <LeftSidebarSoalTengah />
        </div>
        
        {/* Konten Utama (Soal/Pertanyaan) */}
        {/* flex-1 memastikan soal mengambil ruang yang tersedia dan tidak hilang */}
        <main className="flex-1 bg-white border-b lg:border-none h-auto lg:h-full lg:overflow-y-auto">
          <MainContentSoalTengah />
        </main>
        
        {/* Sidebar Kanan (Daftar Modul) */}
        {/* Di mobile, ini akan muncul paling bawah sebelum footer */}
        <div className="w-full lg:w-80 bg-white lg:border-l h-auto lg:h-full lg:overflow-y-auto">
          <SidebarSoalTengah />
        </div>

      </div>

      <BottomNavSoalTengah />
    </div>
  );
};

export default LayoutSoalTengah;