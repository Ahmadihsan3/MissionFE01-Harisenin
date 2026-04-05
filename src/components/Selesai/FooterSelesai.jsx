import React from 'react';

const FooterSelesai = () => (
  <footer className="bg-[#22C55E] text-white flex flex-col md:flex-row items-center justify-between px-6 py-3 gap-2">
    <div className="flex items-center gap-2 cursor-pointer group">
      <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
      <span className="text-sm font-semibold">Foundations of User Experience Design</span>
    </div>
    
    <div className="flex items-center gap-2 cursor-pointer group">
      <span className="text-sm font-semibold">Foundations of User Experience Design</span>
      <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
    </div>
  </footer>
);

export default FooterSelesai;