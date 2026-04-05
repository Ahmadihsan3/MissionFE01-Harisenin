const NavbarSelesai = ({ onOpenModal }) => (
  <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
    <div className="flex items-center gap-4 text-gray-600 cursor-pointer">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
      <span className="font-bold text-gray-700">Foundations of User Experience Design</span>
    </div>
    
    <div className="flex items-center gap-4">
      <button 
        onClick={onOpenModal}
        className="flex items-center gap-2 px-4 py-2 border-2 border-[#4ADE80] text-[#22C55E] rounded-lg font-bold text-xs"
      >
        🏆 Ambil Sertifikat <span className="text-[10px]">▼</span>
      </button>
      <img src="https://via.placeholder.com/40" className="w-10 h-10 rounded-full border" alt="profile" />
    </div>
  </nav>
);

export default NavbarSelesai;