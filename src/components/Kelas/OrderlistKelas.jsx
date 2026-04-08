import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OrderlistKelas = ({ data = [], onDelete }) => {
  const navigate = useNavigate();
  
  // --- LOGIKA PENGURUTAN & PAGINATION ---
  const [currentPage, setCurrentPage] = useState(1);
  const dataPerPage = 9; 

  // 1. Mengurutkan data: Data dengan ID terbesar (terbaru) muncul di depan
  // Kita gunakan spread operator [...data] agar tidak merubah array asli (immutability)
  const safeData = Array.isArray(data) 
    ? [...data].sort((a, b) => b.id - a.id) 
    : [];

  const indexOfLastData = currentPage * dataPerPage;
  const indexOfFirstData = indexOfLastData - dataPerPage;
  
  // Data yang sudah diurutkan kemudian dipotong untuk pagination
  const currentItems = safeData.slice(indexOfFirstData, indexOfLastData);
  const totalPages = Math.ceil(safeData.length / dataPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- FUNGSI RENDER BINTANG (FULL & SETENGAH) ---
  const renderStars = (rating) => {
    const stars = [];
    // Konversi: Jika rating skala 100 (misal 70), bagi 20 jadi 3.5. 
    const displayRating = rating > 5 ? rating / 20 : rating;

    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(displayRating)) {
        // Bintang Penuh
        stars.push(<span key={i} className="text-yellow-400 text-sm">★</span>);
      } else if (i === Math.ceil(displayRating) && displayRating % 1 !== 0) {
        // Bintang Setengah menggunakan teknik Absolute Positioning
        stars.push(
          <span key={i} className="text-yellow-400 text-sm relative inline-block">
            <span className="text-gray-200">★</span>
            <span className="absolute left-0 top-0 overflow-hidden w-1/2">★</span>
          </span>
        );
      } else {
        // Bintang Kosong
        stars.push(<span key={i} className="text-gray-200 text-sm">★</span>);
      }
    }
    return stars;
  };

  return (
    <section className="flex-1 px-4">
      {/* Tampilan Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentItems.length > 0 ? (
          currentItems.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all group relative">
              
              {/* Tombol Action Edit & Hapus (Muncul saat Hover) */}
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <button 
                  onClick={(e) => { e.stopPropagation(); navigate(`/kelas/edit/${item.id}`); }} 
                  className="bg-white/90 backdrop-blur-sm p-2.5 rounded-xl shadow-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-all"
                  title="Edit Kelas"
                >
                  ✏️
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDelete(item.id); }} 
                  className="bg-white/90 backdrop-blur-sm p-2.5 rounded-xl shadow-lg text-red-600 hover:bg-red-600 hover:text-white transition-all"
                  title="Hapus Kelas"
                >
                  🗑️
                </button>
              </div>

              {/* Banner Kursus (ASPECT SQUARE - 1:1) */}
              <div className="w-full aspect-square bg-gray-50 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/400x400?text=No+Image" }}
                />
                
                {/* Badge Rating Melayang */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm border border-white/50">
                  <div className="flex leading-none tracking-tighter">
                    {renderStars(item.rating || 0)}
                  </div>
                  <span className="text-[10px] font-black text-gray-700">
                    {(item.rating > 5 ? item.rating / 20 : Number(item.rating || 0)).toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Konten Kartu */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-extrabold text-gray-900 mb-2 line-clamp-2 h-14 leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 mb-6 line-clamp-2 leading-relaxed italic">
                  "{item.subtitle}"
                </p>

                {/* Profil Instruktur */}
                <div className="flex items-center gap-3 mb-6 mt-auto bg-gray-50/80 p-3 rounded-2xl border border-gray-100">
                  <img 
                    src={item.avatar || `https://ui-avatars.com/api/?name=${item.name}&background=random`} 
                    alt={item.name} 
                    className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" 
                  />
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-gray-800 truncate">{item.name || 'Instructor'}</h4>
                    <p className="text-[10px] text-gray-400 truncate tracking-wide uppercase font-black">{item.job || 'Professional'}</p>
                  </div>
                </div>

                {/* Footer: Harga & Tombol */}
                <div className="flex flex-col gap-4 pt-2">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Investasi</p>
                      <p className="text-xl font-black text-orange-500">
                         Rp {item.price ? Number(item.price).toLocaleString('id-ID') : '0'}K
                      </p>
                    </div>
                    <button 
                      onClick={() => navigate(`/video/${item.id}`)}
                      className="px-6 py-2.5 bg-[#2ECC71] hover:bg-green-600 text-white rounded-xl font-bold text-xs transition-all shadow-md active:scale-95 shadow-green-100"
                    >
                      Masuk Kelas
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-24 text-center">
             <div className="text-4xl mb-4 text-gray-200">📭</div>
             <p className="text-gray-400 font-medium italic">Belum ada kelas yang tersedia.</p>
          </div>
        )}
      </div>

      {/* UI PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center py-20 gap-3">
          <button 
            disabled={currentPage === 1}
            onClick={() => paginate(currentPage - 1)}
            className={`w-12 h-12 flex items-center justify-center border rounded-2xl transition-all ${currentPage === 1 ? 'text-gray-200 border-gray-100' : 'text-gray-600 hover:bg-orange-50 border-gray-200'}`}
          >
            ←
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i + 1}
              onClick={() => paginate(i + 1)}
              className={`w-12 h-12 flex items-center justify-center rounded-2xl text-sm font-black transition-all ${
                currentPage === i + 1 
                ? 'bg-orange-500 text-white shadow-xl scale-110 shadow-orange-200' 
                : 'bg-white text-gray-400 border border-gray-100 hover:bg-gray-50'
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button 
            disabled={currentPage === totalPages}
            onClick={() => paginate(currentPage + 1)}
            className={`w-12 h-12 flex items-center justify-center border rounded-2xl transition-all ${currentPage === totalPages ? 'text-gray-200 border-gray-100' : 'text-gray-600 hover:bg-orange-50 border-gray-200'}`}
          >
            →
          </button>
        </div>
      )}
    </section>
  );
};

export default OrderlistKelas;