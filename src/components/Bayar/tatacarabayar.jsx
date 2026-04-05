import React, { useState } from 'react';

const TataCaraBayar = () => {
  // State untuk mengontrol bagian mana yang terbuka
  const [openSections, setOpenSections] = useState({
    atm: true,
    mobile: true,
    internet: true,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const InstructionList = ({ steps }) => (
    <ol className="list-decimal list-outside ml-5 space-y-2 text-gray-600 text-sm leading-relaxed">
      {steps.map((step, index) => (
        <li key={index} className="pl-2">{step}</li>
      ))}
    </ol>
  );

  const AccordionSection = ({ title, isOpen, onToggle, children }) => (
    <div className="border border-gray-200 rounded-xl mb-4 overflow-hidden bg-white shadow-sm">
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-bold text-gray-800 uppercase text-sm tracking-wide">
          {title}
        </span>
        <svg
          className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && <div className="p-5 pt-0 border-t border-gray-50">{children}</div>}
    </div>
  );

  return (
    <div className="w-full mx-auto p-4 bg-white border rounded-xl">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Tata Cara Pembayaran</h2>

      {/* ATM BCA Section */}
      <AccordionSection
        title="ATM BCA"
        isOpen={openSections.atm}
        onToggle={() => toggleSection('atm')}
      >
        <InstructionList
          steps={[
            "Masukkan kartu ATM dan PIN BCA Anda",
            'Di menu utama, pilih "Transaksi Lainnya". Pilih "Transfer". Pilih "Ke BCA Virtual Account"',
            "Masukkan nomor Virtual Account",
            "Pastikan data Virtual Account Anda benar, kemudian masukkan angka yang perlu Anda bayarkan, kemudian pilih 'Benar'",
            "Cek dan perhatikan konfirmasi pembayaran dari layar ATM, jika sudah benar pilih 'Ya', atau pilih 'Tidak' jika data di layar masih salah",
            "Transaksi Anda sudah selesai. Pilih 'Tidak' untuk tidak melanjutkan transaksi lain",
          ]}
        />
      </AccordionSection>

      {/* Mobile Banking BCA Section */}
      <AccordionSection
        title="Mobile Banking BCA"
        isOpen={openSections.mobile}
        onToggle={() => toggleSection('mobile')}
      >
        <InstructionList
          steps={[
            "Buka Aplikasi BCA Mobile",
            'Pilih "m-BCA", kemudian pilih "m-Transfer"',
            'Pilih "BCA Virtual Account"',
            "Masukkan nomor Virtual Account, lalu pilih 'OK'",
            "Klik tombol 'Send' yang berada di sudut kanan atas aplikasi untuk melakukan transfer",
            "Klik 'OK' untuk melanjutkan pembayaran",
            "Masukkan PIN Anda untuk meng-otorisasi transaksi",
            "Transaksi Anda telah selesai",
          ]}
        />
      </AccordionSection>

      {/* Internet Banking BCA Section */}
      <AccordionSection
        title="Internet Banking BCA"
        isOpen={openSections.internet}
        onToggle={() => toggleSection('internet')}
      >
        <InstructionList
          steps={[
            "Login ke KlikBCA Individual",
            'Pilih "Transfer", kemudian pilih "Transfer ke BCA Virtual Account"',
            "Masukkan nomor Virtual Account",
            "Pilih 'Lanjutkan' untuk melanjutkan pembayaran",
            "Masukkan 'RESPON KEYBCA APPLI 1' yang muncul pada Token BCA Anda, lalu klik tombol 'Kirim'",
            "Pembayaran telah selesai",
          ]}
        />
      </AccordionSection>
    </div>
  );
};

export default TataCaraBayar;