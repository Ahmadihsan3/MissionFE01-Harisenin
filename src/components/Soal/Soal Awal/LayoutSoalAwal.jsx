import React from 'react';
import NavbarSoalAwal from './NavbarSoalAwal';
import BottomNavSoalAwal from './BottomNavSoalAwal';
import LeftSidebarSoalAwal from './LeftSidebarSoalAwal';
import MainContentSoalAwal from './MainContentSoalAwal';
import SidebarSoalAwal from './SidebarSoalAwal';

const LayoutSoalAwal = () => {
  return (
    // Di mobile, biarkan height auto agar konten bisa di-scroll secara alami ke bawah
    <div className="flex flex-col min-h-screen lg:h-screen bg-gray-100 font-sans">
      <NavbarSoalAwal />
      
      {/* Container Utama */}
      {/* Di layar besar (lg), kita kunci height dan overflow agar sidebar scroll mandiri */}
      {/* Di mobile, kita biarkan flex-col biasa */}
      <div className="flex flex-col lg:flex-row flex-1 lg:overflow-hidden">
        
        {/* Sidebar Kiri (List Soal) */}
        {/* Tambahkan border-b di mobile untuk pemisah */}
        <div className="w-full lg:w-64 bg-white border-b lg:border-r lg:overflow-y-auto">
          <LeftSidebarSoalAwal />
        </div>
        
        {/* Konten Utama (Pertanyaan) */}
        {/* flex-1 memastikan bagian ini mengambil sisa ruang yang ada */}
        <main className="flex-1 bg-white lg:overflow-y-auto">
          <MainContentSoalAwal />
        </main>
        
        {/* Sidebar Kanan (Daftar Modul) */}
        <div className="w-full lg:w-80 bg-white border-t lg:border-l lg:overflow-y-auto">
          <SidebarSoalAwal />
        </div>

      </div>

      {/* Bottom Nav tetap di bawah */}
      <BottomNavSoalAwal />
    </div>
  );
};

export default LayoutSoalAwal;