import React, { useState } from 'react';
// Karena semua file berada di folder 'Selesai' yang sama, gunakan ./
import NavbarSelesai from './NavbarSelesai';
import SidebarSelesai from './SidebarSelesai';
import BannerSelesai from './BannerSelesai';
import ResultCardSelesai from './ResultCardSelesai'; 
import ModalSertifikatSelesai from './ModalSertifikatSelesai';
import FooterSelesai from './FooterSelesai';

const HalamanSelesai = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  return (
    <div className="flex flex-col min-h-screen bg-[#F3F5F7] font-sans text-sm">
      <NavbarSelesai onOpenModal={() => setIsModalOpen(true)} />
      
      <main className="flex-grow flex flex-col lg:flex-row relative">
        {/* Konten Utama (75% lebar) */}
        <div className="w-full lg:w-3/4 flex flex-col relative bg-[#F3F5F7]">
          <BannerSelesai />
          
          <div className="p-8 md:p-12">
            <ResultCardSelesai />
            
            <div className="mt-10">
              <h3 className="text-2xl font-bold text-gray-800">Selesai!</h3>
              <p className="text-gray-500 mt-2">Pretest sudah selesai dan kami sudah mengetahui progresmu.</p>
              <p className="text-gray-500">Saatnya memulai kelas!</p>
            </div>
          </div>
          
          {/* Popup Ambil Sertifikat */}
          {isModalOpen && (
            <div className="absolute top-6 right-6 z-50">
              <ModalSertifikatSelesai onClose={() => setIsModalOpen(false)} />
            </div>
          )}
        </div>

        {/* Sidebar Kanan (25% lebar) */}
        <div className="w-full lg:w-1/4 border-l border-gray-200 bg-white">
          <SidebarSelesai />
        </div>
      </main>

      <FooterSelesai />
    </div>
  );
};

export default HalamanSelesai;