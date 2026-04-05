import React from 'react';
import { jsPDF } from 'jspdf';

const CertDetailSertifikat = () => {
  
  const downloadPDF = () => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [800, 500] // Sesuaikan dengan rasio gambar sertifikatmu
    });

    const imgProps = doc.getImageProperties('/assets/sertifikat.png');
    const pdfWidth = doc.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    // Menambahkan gambar ke PDF
    doc.addImage('/assets/sertifikat.png', 'PNG', 0, 0, pdfWidth, pdfHeight);
    
    // Nama file saat didownload
    doc.save('Sertifikat-Big4-Auditor.pdf');
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
      
      {/* AREA VISUAL SERTIFIKAT */}
      <div className="bg-[#F2FAF2] p-4 md:p-10 flex items-center justify-center gap-4 min-h-[300px] md:min-h-[450px]">
        <div className="hidden md:block w-32 h-[320px] bg-[#D4EDD4]/50 rounded-lg"></div>
        
        <div className="z-10 w-full max-w-[800px] bg-white shadow-2xl rounded-sm overflow-hidden">
          <img 
            src="/assets/sertifikat.png" 
            alt="Certificate" 
            className="w-full h-auto block"
          />
        </div>

        <div className="hidden md:block w-32 h-[320px] bg-[#D4EDD4]/50 rounded-lg"></div>
      </div>

      {/* AREA DETAIL & TOMBOL */}
      <div className="p-6 md:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex-grow">
          <h2 className="text-xl md:text-2xl font-black text-[#2A2D35] mb-2">
            Big 4 Auditor Financial Analyst
          </h2>
          <p className="text-gray-500 text-sm mb-6 max-w-2xl leading-relaxed">
            Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik
          </p>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/avatar.png" 
                alt="Jenna Ortega" 
                className="w-12 h-12 rounded-lg object-cover bg-orange-100"
              />
              <div className="flex flex-col">
                <span className="font-bold text-gray-800 text-sm">Jenna Ortega</span>
                <span className="text-[10px] text-gray-400 font-semibold uppercase">Senior Accountant di Gojek</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 pl-0 sm:pl-4 sm:border-l border-gray-100 text-[#FFB01F]">
               <span>★ ★ ★</span><span className="text-gray-200">★ ★</span>
               <span className="font-bold text-gray-800 text-xs ml-1">3.5 (86)</span>
            </div>
          </div>
        </div>

        {/* Update: Menambahkan onClick={downloadPDF} */}
        <button 
          onClick={downloadPDF}
          className="w-full md:w-auto flex items-center justify-center gap-2.5 px-6 py-3 border-2 border-[#22C55E] text-[#22C55E] rounded-lg font-bold text-sm hover:bg-green-50 transition-all active:scale-95 group"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Sertifikat
        </button>
      </div>
    </div>
  );
};

export default CertDetailSertifikat;