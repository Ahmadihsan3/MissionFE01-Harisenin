import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate

const SidebarKelas = () => {
  const navigate = useNavigate(); // 2. Inisialisasi navigate

  const menus = [
    { name: 'Profil Saya', icon: '👤', path: '/profil' },
    { name: 'Kelas Saya', icon: '📁', path: '/kelas', active: true }, // Aktif di sini
    { name: 'Pesanan Saya', icon: '💳', path: '/pesanan' }, // Navigasi ke pesanan
  ];

  return (
    <aside className="w-full md:w-1/4">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm sticky top-4">
        <h2 className="text-xl font-bold text-gray-800 mb-1">Daftar Kelas</h2>
        <p className="text-xs text-gray-400 mb-8 font-medium">
          Akses materi belajar dan mulai tingkatkan pengetahuan Anda!
        </p>
        
        <nav className="space-y-3">
          {menus.map((menu) => (
            <button
              key={menu.name}
              onClick={() => navigate(menu.path)} // 3. Fungsi untuk pindah halaman
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm transition-all ${
                menu.active 
                ? 'bg-[#FFF9E5] text-[#F39C12] font-bold border border-[#F39C12]' 
                : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span className="text-lg">{menu.icon}</span>
              {menu.name}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default SidebarKelas;