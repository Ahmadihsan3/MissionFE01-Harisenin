import React from 'react';
import Headers from '../Header';
import FooterBeranda from '../Footer';
import SidebarPesanan from './SidebarPesanan';
import OrderlistPesanan from './OrderlistPesanan';

const BerandaPesanan = () => {
  const dummyData = [
    { id: 'HEL/VI/10062023', date: '10 Juni 2023, 14.17', status: 'Berhasil', title: 'Belajar Microsoft Office dan Google Workspace untuk Pemula', price: 'Rp 300.000' },
    { id: 'HEL/VI/10062023', date: '10 Juni 2023, 14.17', status: 'Gagal', title: 'Belajar Microsoft Office dan Google Workspace untuk Pemula', price: 'Rp 300.000' },
    { id: 'HEL/VI/10062023', date: '10 Juni 2023, 14.17', status: 'Belum Bayar', title: 'Belajar Microsoft Office dan Google Workspace untuk Pemula', price: 'Rp 300.000' },
    { id: 'HEL/VI/10062023', date: '10 Juni 2023, 14.17', status: 'Berhasil', title: 'Belajar Microsoft Office dan Google Workspace untuk Pemula', price: 'Rp 300.000' },
  ];

  return (
    <div className="bg-[#FFFDF3] min-h-screen">
      <Headers />
      <main className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <SidebarPesanan />
        {/* Pastikan nama props-nya 'data' sesuai dengan di OrderlistPesanan */}
        <OrderlistPesanan data={dummyData} />
      </main>
      <FooterBeranda />
    </div>
  );
};

export default BerandaPesanan;