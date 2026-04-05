import React from 'react';
import NavbarSertifikat from './NavbarSertifikat';
import BreadcrumbSertifikat from './BreadcrumbSertifikat';
import CertDetailSertifikat from './CertDetailSertifikat';
import FooterSertifikat from './FooterSertifikat';

const HalamanSertifikat = () => {
  return (
    // Background warna gading/krem pucat sesuai gambar
    <div className="min-h-screen bg-[#FFFDF5] font-sans">
      <NavbarSertifikat />
      
      <main className="max-w-[1100px] mx-auto px-4 md:px-6 py-8">
        <BreadcrumbSertifikat />
        
        {/* Konten utama kartu sertifikat */}
        <div className="mt-8">
          <CertDetailSertifikat />
        </div>
      </main>

      <FooterSertifikat />
    </div>
  );
};

export default HalamanSertifikat;