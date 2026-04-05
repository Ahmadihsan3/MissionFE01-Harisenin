import React from 'react';
import NavbarRangkuman from './NavbarRangkuman';
import SidebarRangkuman from './SidebarRangkuman';
import VideoPlayerRangkuman from './VideoPlayerRangkuman';
import ContentRangkuman from './ContentRangkuman';
import FooterRangkuman from './FooterRangkuman';

const DashboardRangkuman = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-[13px]">
      <NavbarRangkuman />
      
      <main className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        {/* Konten Utama */}
        <div className="w-full lg:w-3/4 flex flex-col overflow-y-auto">
          <VideoPlayerRangkuman />
          <ContentRangkuman />
        </div>

        {/* Sidebar Daftar Modul */}
        <div className="w-full lg:w-1/4 border-l border-gray-200 bg-white">
          <SidebarRangkuman />
        </div>
      </main>

      <FooterRangkuman />
    </div>
  );
};

export default DashboardRangkuman;