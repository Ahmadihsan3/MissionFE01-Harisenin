import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OrderlistPesanan = ({ data = [], onDelete }) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const dataPerPage = 5;

  // Urutkan berdasarkan ID terbaru (biar yang baru ditambah muncul paling atas)
  const sortedData = [...data].sort((a, b) => b.id - a.id);

  const indexOfLastData = currentPage * dataPerPage;
  const indexOfFirstData = indexOfLastData - dataPerPage;
  const currentItems = sortedData.slice(indexOfFirstData, indexOfLastData);
  const totalPages = Math.ceil(sortedData.length / dataPerPage);

  // Helper untuk format Rupiah
  const formatIDR = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <section className="flex-1">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
          <div>
            <h3 className="font-bold text-gray-700">Daftar Transaksi Pelanggan</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Log Pesanan Lokal</p>
          </div>
          <span className="text-xs font-bold bg-white px-4 py-1.5 rounded-full border border-gray-100 shadow-sm">
            {sortedData.length} Pesanan
          </span>
        </div>

        <div className="divide-y divide-gray-50">
          {currentItems.length > 0 ? (
            currentItems.map((item) => (
              <div key={item.id} className="p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-gray-50/50 transition-colors">
                
                {/* Badge Inisial Nama (Karena pesanan pelanggan biasanya tidak pakai gambar profil kelas) */}
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 font-black text-lg flex-shrink-0">
                  {item.customerName ? item.customerName.charAt(0).toUpperCase() : '?'}
                </div>

                {/* Info Utama */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-gray-800 truncate">{item.customerName}</h4>
                    <span className={`text-[9px] px-2 py-0.5 rounded-md font-bold uppercase ${
                      item.status === 'Selesai' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-medium">{item.className}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{item.orderDate} • {item.paymentMethod}</p>
                </div>

                {/* Harga */}
                <div className="text-right sm:text-right">
                  <p className="text-blue-600 font-black text-sm">{formatIDR(item.totalPrice)}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-2 ml-auto sm:ml-4">
                  <button 
                    onClick={() => navigate(`/pesanan/edit/${item.id}`)} // SUDAH SINKRON KE PESANAN
                    className="p-2.5 text-blue-500 bg-blue-50 rounded-xl hover:bg-blue-500 hover:text-white transition-all shadow-sm"
                    title="Edit Pesanan"
                  >
                    ✏️
                  </button>
                  <button 
                    onClick={() => onDelete(item.id)}
                    className="p-2.5 text-red-500 bg-red-50 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                    title="Hapus"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-20 text-center">
              <div className="text-4xl mb-4">🛒</div>
              <p className="text-gray-400 italic text-sm">Belum ada pesanan yang tercatat.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 flex justify-center gap-1.5 bg-gray-50/30 border-t border-gray-50">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 rounded-lg font-bold text-[10px] transition-all ${
                  currentPage === i + 1 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
                  : 'bg-white border border-gray-200 text-gray-400 hover:border-blue-300'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default OrderlistPesanan;