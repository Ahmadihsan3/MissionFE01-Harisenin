import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OrderlistKelas = ({ data = [], onDelete }) => {
  const navigate = useNavigate();
  
  // --- LOGIKA PAGINATION ---
  const [currentPage, setCurrentPage] = useState(1);
  const dataPerPage = 9; // Menampilkan 9 data per halaman

  const safeData = Array.isArray(data) ? data : [];
  const indexOfLastData = currentPage * dataPerPage;
  const indexOfFirstData = indexOfLastData - dataPerPage;
  
  // Data yang dipotong untuk halaman aktif
  const currentItems = safeData.slice(indexOfFirstData, indexOfLastData);
  const totalPages = Math.ceil(safeData.length / dataPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Fungsi untuk merender bintang berdasarkan rating (Skala 1-100)
  const renderStars = (rating) => {
    const starCount = Math.round(rating / 20); // Konversi ke skala 5 bintang
    return "⭐".repeat(starCount || 1);
  };

  return (
    <section className="flex-1">
      {/* Tampilan Grid: 3 Kolom di Desktop, 1 di Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentItems.length > 0 ? (
          currentItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all relative group">
              
              {/* Tombol Action Edit & Hapus (Muncul saat Hover) */}
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button 
                  onClick={() => navigate(`/kelas/edit/${item.id}`)} 
                  className="bg-white p-2 rounded-full shadow-md text-blue-500 hover:bg-blue-500 hover:text-white transition-all"
                  title="Edit Kelas"
                >
                  ✏️
                </button>
                <button 
                  onClick={() => onDelete(item.id)} 
                  className="bg-white p-2 rounded-full shadow-md text-red-500 hover:bg-red-500 hover:text-white transition-all"
                  title="Hapus Kelas"
                >
                  🗑️
                </button>
              </div>

              {/* Banner Kursus */}
              <div className="h-44 w-full bg-gray-100 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/400x250?text=No+Image" }}
                />
              </div>

              {/* Konten Kartu */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-800 leading-snug mb-2 line-clamp-2 h-12">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed">
                  {item.subtitle}
                </p>

                {/* Profil Instruktur */}
                <div className="flex items-center gap-3 mb-6 mt-auto">
                  <img 
                    src={item.avatar || `https://ui-avatars.com/api/?name=${item.name}&background=random`} 
                    alt={item.name} 
                    className="w-10 h-10 rounded-full object-cover border border-gray-100" 
                  />
                  <div className="overflow-hidden">
                    <h4 className="text-sm font-bold text-gray-700 truncate">{item.name || 'Instructor'}</h4>
                    <p className="text-[11px] text-gray-400 truncate">{item.job || 'Professional'}</p>
                  </div>
                </div>

                {/* Footer: Rating & Harga */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1 text-xs">
                      <span className="text-yellow-400">{renderStars(item.rating)}</span>
                      <span className="text-gray-400 font-medium">({item.rating || 0})</span>
                    </div>
                  </div>
                  <div className="text-[#2ECC71] font-bold text-lg">
                    Rp {item.price ? Number(item.price).toLocaleString('id-ID') : '0'}K
                  </div>
                </div>

                {/* Tombol Masuk Kelas */}
                <button 
                  onClick={() => navigate(`/video/${item.id}`)}
                  className="mt-4 w-full py-2.5 bg-[#2ECC71] hover:bg-green-600 text-white rounded-xl font-bold text-sm transition-colors shadow-sm"
                >
                  Masuk Kelas
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-gray-400 italic">
            Belum ada data kursus tersedia.
          </div>
        )}
      </div>

      {/* --- UI PAGINATION (NOMOR HALAMAN) --- */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center py-12 gap-2">
          <button 
            disabled={currentPage === 1}
            onClick={() => paginate(currentPage - 1)}
            className={`px-4 py-2 border rounded-lg text-sm font-bold ${currentPage === 1 ? 'text-gray-300 border-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i + 1}
              onClick={() => paginate(i + 1)}
              className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-bold transition-all ${
                currentPage === i + 1 
                ? 'bg-orange-500 text-white shadow-lg scale-110' 
                : 'bg-white text-gray-400 border border-gray-100 hover:bg-gray-50'
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button 
            disabled={currentPage === totalPages}
            onClick={() => paginate(currentPage + 1)}
            className={`px-4 py-2 border rounded-lg text-sm font-bold ${currentPage === totalPages ? 'text-gray-300 border-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

export default OrderlistKelas;