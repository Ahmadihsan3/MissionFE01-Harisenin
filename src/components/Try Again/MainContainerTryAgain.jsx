import React from 'react';
import SidebarTryAgain from './SidebarTryAgain';
import ContentTryAgain from './ContentTryAgain';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MainContainerTryAgain = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <header className="bg-white border-b px-4 py-3 flex justify-between items-center sticky top-0 z-30">
        <div className="flex items-center gap-2 text-gray-600 cursor-pointer text-sm">
          <ChevronLeft size={18} />
          <span className="truncate max-w-[200px] md:max-w-none">Foundations of User Experience Design</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
            <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full w-10/12"></div>
            </div>
            <span className="text-xs font-bold text-green-500 text-nowrap">10/12</span>
          </div>
          <img src="assets/avatar.png" alt="Profile" className="w-8 h-8 rounded-full border border-amber-300" />
        </div>
      </header>

      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Konten Utama (Scrollable) */}
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          <ContentTryAgain />
        </main>

        {/* Sidebar Kanan */}
        <aside className="w-full lg:w-[320px] xl:w-[380px] border-l border-gray-100 overflow-y-auto h-fit lg:h-[calc(100vh-120px)] sticky top-[60px]">
          <SidebarTryAgain />
        </aside>
      </div>

      {/* Footer Navigasi Hijau */}
      <footer className="bg-[#30D058] text-white p-3 flex justify-between items-center text-[10px] md:text-xs font-medium fixed bottom-0 w-full z-20">
        <div className="flex items-center gap-1 cursor-pointer hover:underline">
          <ChevronLeft size={14} />
          <span>Foundations of User Experience Design</span>
        </div>
        <div className="flex items-center gap-1 cursor-pointer hover:underline">
          <span>Foundations of User Experience Design</span>
          <ChevronRight size={14} />
        </div>
      </footer>
    </div>
  );
};

export default MainContainerTryAgain;