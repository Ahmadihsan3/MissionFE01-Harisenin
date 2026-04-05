import React from 'react';
import Headers from '../Header';
import FooterBeranda from '../Footer';
import SidebarProfil from './SidebarProfil';
import OrderlistProfil from './OrderlistProfil';

const BerandaProfil = () => {
  return (
    <div className="bg-[#FFFDF3] min-h-screen">
      <Headers />
      
      <main className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        {/* Sisi Kiri */}
        <SidebarProfil />

        {/* Sisi Kanan (Formulir) */}
        <OrderlistProfil />
      </main>

      <FooterBeranda />
    </div>
  );
};

export default BerandaProfil;