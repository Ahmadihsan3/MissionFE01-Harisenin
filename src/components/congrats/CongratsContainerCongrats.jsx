import React from 'react';
import { useLocation } from 'react-router-dom';
import SidebarCongrats from './SidebarCongrats';
import MainContentCongrats from './MainContentCongrats';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ModalReviewCongrats from '../Review/ModalReviewCongrats';

const CongratsContainerCongrats = () => {
  const location = useLocation();
  
  // Modal muncul jika URL berakhir dengan /review
  const isReviewVisible = location.pathname === '/review';

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans relative">
      {/* Navbar */}
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-3 text-gray-500 text-sm">
          <ChevronLeft size={20} />
          <span>Foundations of User Experience Design</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full w-full"></div>
            </div>
            <span className="text-xs font-bold text-[#30D058]">10/12</span>
          </div>
          <img src="/assets/avatar.png" alt="User" className="w-8 h-8 rounded-full border border-amber-300" />
        </div>
      </header>

      {/* Body Layout */}
      <div className="flex flex-1 flex-col lg:flex-row">
        <main className="flex-1 overflow-y-auto">
          <MainContentCongrats />
        </main>
        <aside className="w-full lg:w-[350px] border-l border-gray-100">
          <SidebarCongrats />
        </aside>
      </div>

      {/* Footer */}
      <footer className="bg-[#30D058] text-white p-4 flex justify-between items-center text-xs font-medium sticky bottom-0 z-20">
        <div className="flex items-center gap-2">
          <ChevronLeft size={16} />
          <span>Foundations of User Experience Design</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Foundations of User Experience Design</span>
          <ChevronRight size={16} />
        </div>
      </footer>

      {/* MODAL OVERLAY BERDASARKAN RUTE */}
      {isReviewVisible && <ModalReviewCongrats />}
    </div>
  );
};

export default CongratsContainerCongrats;