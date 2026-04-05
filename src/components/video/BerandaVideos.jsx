import React from 'react';
import SidebarVideos from './SidebarVideos';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import VideosList from './Videoslist';

const BerandaVideos = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top Navbar */}
      <header className="h-16 border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 bg-white z-50">
        <div className="flex items-center gap-4 cursor-pointer group">
          <ChevronLeft size={20} className="text-gray-600 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold text-gray-700">Foundations of User Experience Design</span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-32 h-1.5 bg-orange-100 rounded-full">
              <div className="w-[75%] h-full bg-orange-400 rounded-full" />
            </div>
            <span className="text-xs font-black text-green-500">10/12</span>
            <ChevronDown size={14} className="text-green-500" />
          </div>
          <img src="assets/avatar.png" className="w-9 h-9 rounded-full ring-2 ring-gray-50" alt="User" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-col lg:flex-row flex-1">
        <VideosList />
        <SidebarVideos />
      </main>

      {/* Bottom Navigation Footer */}
      <footer className="h-14 bg-[#3ecf4c] text-white flex items-center justify-between px-8 sticky bottom-0 z-50">
        <div className="flex items-center gap-2 text-[11px] font-bold cursor-pointer hover:opacity-80 transition-opacity uppercase tracking-wider">
          <ChevronLeft size={16} />
          Foundations of User Experience Design
        </div>
        <div className="flex items-center gap-2 text-[11px] font-bold cursor-pointer hover:opacity-80 transition-opacity uppercase tracking-wider text-right">
          Foundations of User Experience Design
          <ChevronRight size={16} />
        </div>
      </footer>
    </div>
  );
};

export default BerandaVideos;