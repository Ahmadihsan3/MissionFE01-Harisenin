// components/sertifikat/FooterSertifikat.jsx
import React from 'react';

const FooterSertifikat = () => {
  const links = [
    { title: 'Kategori', items: ['Digital & Teknologi', 'Pemasaran', 'Manajemen Bisnis', 'Pengembangan Diri', 'Desain'] },
    { title: 'Perusahaan', items: ['Tentang Kami', 'FAQ', 'Kebijakan Privasi', 'Ketentuan Layanan', 'Bantuan'] },
    { title: 'Komunitas', items: ['Tips Sukses', 'Blog'] },
  ];

  return (
    <footer className="bg-white mt-16 px-6 md:px-12 py-16 border-t border-gray-100">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
        
        {/* Bagian Info Perusahaan */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-1 mb-6">
            <span className="text-2xl font-bold text-[#FFB01F]">video</span>
            <span className="text-2xl font-bold text-[#2A2D35]">belajar</span>
          </div>
          <p className="font-bold text-gray-800 mb-2 leading-snug">
            Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
          </p>
          <p className="text-sm text-gray-500 max-w-md">
            Jl. Usman Effendi No. 50 Lowokwaru, Malang
          </p>
          <p className="text-sm text-gray-500 mt-2">
            +62-877-7123-1234
          </p>
        </div>

        {/* Bagian Link Navigasi */}
        {links.map((group, idx) => (
          <div key={idx}>
            <h5 className="font-bold text-gray-800 mb-5">{group.title}</h5>
            <ul className="space-y-3.5">
              {group.items.map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-gray-600 hover:text-[#FFB01F] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bagian Bawah: Copyright & Sosmed */}
      <div className="max-w-[1200px] mx-auto mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        <p>@2023 Gerobak Sayur All Rights Reserved.</p>
        <div className="flex items-center gap-4 text-gray-400">
          {['in', 'f', '📸', 't'].map((icon, i) => (
            <a key={i} href="#" className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 hover:text-[#FFB01F] transition-colors">
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default FooterSertifikat;