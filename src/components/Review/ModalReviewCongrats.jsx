import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';

const ModalReviewCongrats = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0); 
  const [hover, setHover] = useState(0);

  // Fungsi untuk membatalkan (kembali ke halaman congrats)
  const handleCancel = () => {
    navigate('/congrats'); 
  };

  // Fungsi saat selesai (navigasi ke halaman rangkuman)
  const handleSelesai = () => {
    // Di sini kamu bisa menambahkan logika simpan data ke API jika diperlukan
    navigate('/rangkuman'); 
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      {/* Backdrop Gelap Transparan */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" 
        onClick={handleCancel} 
      />
      
      {/* Box Modal */}
      <div className="relative bg-white rounded-[24px] p-8 md:p-10 max-w-[480px] w-full shadow-2xl z-10 text-center flex flex-col items-center animate-in fade-in zoom-in duration-200">
        <h3 className="text-[18px] font-extrabold text-gray-900 mb-2 font-sans">Tulis Review Terbaikmu!</h3>
        <p className="text-gray-500 text-[13px] mb-6 leading-relaxed font-sans">Apakah kamu yakin untuk menyelesaikan pretest ini?</p>

        {/* Rating Dinamis */}
        <div className="flex gap-2 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <button 
              key={star} 
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className="transition-transform hover:scale-110 active:scale-95"
            >
              <Star 
                size={32} 
                className={`transition-colors duration-200 ${
                  star <= (hover || rating) 
                    ? "text-amber-400 fill-amber-400" 
                    : "text-gray-200 fill-gray-200"
                }`} 
              />
            </button>
          ))}
        </div>

        <textarea 
          placeholder="Masukkan Review"
          className="w-full h-32 p-4 bg-white border border-gray-200 rounded-xl mb-8 focus:outline-none focus:ring-2 focus:ring-[#30D058] text-sm resize-none font-sans"
        ></textarea>
        
        <div className="flex gap-4 w-full">
          {/* Tombol Batal ke /congrats */}
          <button 
            onClick={handleCancel} 
            className="flex-1 py-3 border border-[#30D058] text-[#30D058] font-bold rounded-[14px] text-sm hover:bg-green-50 transition-colors font-sans"
          >
            Batal
          </button>
          
          {/* Tombol Selesai ke /rangkuman */}
          <button 
            onClick={handleSelesai}
            className="flex-1 py-3 bg-[#30D058] text-white font-bold rounded-[14px] text-sm shadow-md hover:bg-[#28b84d] transition-colors font-sans"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalReviewCongrats;