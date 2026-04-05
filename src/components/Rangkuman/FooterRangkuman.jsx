const FooterRangkuman = () => (
  <footer className="bg-green-500 text-white flex justify-between items-center px-4 py-3 sticky bottom-0">
    <button className="flex items-center gap-2 hover:bg-white/10 px-3 py-1 rounded transition-colors text-left">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
      <span className="hidden sm:inline font-semibold">Foundations of User Experience Design</span>
    </button>
    
    <button className="flex items-center gap-2 hover:bg-white/10 px-3 py-1 rounded transition-colors text-right">
      <span className="hidden sm:inline font-semibold">Foundations of User Experience Design</span>
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
    </button>
  </footer>
);

export default FooterRangkuman;