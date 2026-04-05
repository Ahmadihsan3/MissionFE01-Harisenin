const SidebarRangkuman = () => {
  const listMateri = [
    { type: 'video', title: 'Video: Introduction to HR', detail: '12 Menit', done: true },
    { type: 'video', title: 'Video: Introduction to HR', detail: '12 Menit', done: true },
    { type: 'video', title: 'Video: Introduction to HR', detail: '12 Menit', done: true },
    { type: 'video', title: 'Video: Introduction to HR', detail: '12 Menit', done: true },
    { type: 'video', title: 'Video: Introduction to HR', detail: '12 Menit', done: true },
    { type: 'file', title: 'Rangkuman: Introduction to HR', detail: '12 Menit', active: true },
    { type: 'quiz', title: 'Quiz: Introduction to HR', detail: '10 Pertanyaan', done: false },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 font-bold text-gray-700 border-b">Daftar Modul</div>
      
      {/* Header Accordion */}
      <div className="p-4 bg-gray-50 flex justify-between items-center border-b cursor-pointer">
        <span className="font-bold text-gray-800">Introduction to HR</span>
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 15l7-7 7 7" /></svg>
      </div>

      {/* List Items */}
      <div className="flex-grow">
        {listMateri.map((item, idx) => (
          <div key={idx} className={`flex items-start gap-3 p-3 border-b cursor-pointer transition-colors ${item.active ? 'bg-green-50 border-green-500 border-l-4' : 'hover:bg-gray-50'}`}>
            <div className={`mt-1 ${item.done ? 'text-green-500' : item.active ? 'text-gray-600' : 'text-gray-400'}`}>
              {item.done ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              )}
            </div>
            <div>
              <p className={`font-semibold ${item.active ? 'text-green-800' : 'text-gray-700'}`}>{item.title}</p>
              <p className="text-[11px] text-gray-400">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Sidebar */}
      <div className="mt-auto">
        <div className="p-4 bg-gray-50 border-t flex justify-between items-center text-gray-500 cursor-pointer">
          <span className="font-bold">Introduction to HR</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
        </div>
        <button className="w-full bg-orange-400 hover:bg-orange-500 text-white py-4 font-bold flex items-center justify-center gap-2 transition-colors">
          <span className="text-lg">☆</span> Beri Review & Rating
        </button>
      </div>
    </div>
  );
};

export default SidebarRangkuman;