import React from 'react';

const OrderlistPesanan = ({ data = [] }) => {
  // Objek untuk membedakan warna status
  const statusStyles = {
    'Berhasil': 'bg-green-100 text-green-500',
    'Gagal': 'bg-red-100 text-red-500',
    'Belum Bayar': 'bg-orange-50 text-orange-400'
  };

  return (
    <section className="flex-1">
      {/* Container Putih Besar */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm min-h-[600px] flex flex-col">
        
        {/* 1. Header Area (Filter & Search) - Muncul 1x di atas */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-8 gap-4 border-b pb-6">
          <div className="flex gap-8 w-full lg:w-auto overflow-x-auto">
            {['Semua Pesanan', 'Menunggu', 'Berhasil', 'Gagal'].map((tab, i) => (
              <button key={tab} className={`pb-4 text-sm font-semibold whitespace-nowrap ${i === 0 ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-400'}`}>
                {tab}
              </button>
            ))}
          </div>
          
          <div className="flex gap-3 w-full lg:w-auto">
            <div className="relative flex-grow lg:w-64">
              <input type="text" placeholder="Cari Kelas" className="w-full border rounded-lg pl-4 pr-10 py-2 text-sm outline-none bg-gray-50 focus:ring-1 focus:ring-orange-400" />
              <span className="absolute right-3 top-2.5 text-xs">🔍</span>
            </div>
            <select className="border rounded-lg px-4 py-2 text-sm text-gray-500 bg-white outline-none">
              <option>Urutkan</option>
            </select>
          </div>
        </div>

        {/* 2. List Pesanan - Melakukan Looping Langsung di Sini */}
        <div className="space-y-6 flex-grow">
          {data.length > 0 ? (
            data.map((order, index) => (
              <div key={index} className="border rounded-lg overflow-hidden bg-white shadow-sm">
                {/* Bagian Atas Kartu */}
                <div className="px-4 py-3 flex justify-between items-center border-b border-gray-100">
                  <div className="text-[11px] md:text-xs text-gray-500">
                    No. Invoice: <span className="text-blue-500 font-semibold">{order.id}</span>
                    <span className="mx-3 text-gray-200">|</span>
                    Waktu Pembayaran: <span className="text-gray-600">{order.date}</span>
                  </div>
                  <span className={`px-3 py-1 rounded text-[10px] font-bold ${statusStyles[order.status] || 'bg-gray-100'}`}>
                    {order.status}
                  </span>
                </div>

                {/* Bagian Tengah Kartu */}
                <div className="p-4 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-200 rounded flex-shrink-0">
                      <img src="assets/pesanan.jpg" alt="thumb" className="w-full h-full object-cover rounded" />
                    </div>
                    <h4 className="text-sm font-bold text-gray-700 leading-tight max-w-xs md:max-w-md">
                      {order.title}
                    </h4>
                  </div>
                  <div className="text-right border-l pl-6 md:pl-10">
                    <p className="text-[10px] text-gray-400 uppercase">Harga</p>
                    <p className="font-extrabold text-gray-800 text-sm md:text-base">{order.price}</p>
                  </div>
                </div>

                {/* Bagian Bawah Kartu */}
                <div className="px-4 py-3 bg-gray-50/30 flex justify-between items-center border-t border-gray-100">
                  <span className="text-[11px] text-gray-400">Total Pembayaran</span>
                  <span className="font-bold text-green-500">{order.price}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 text-gray-400 italic">Belum ada pesanan yang tersedia.</div>
          )}
        </div>

        {/* 3. Pagination - Muncul 1x di paling bawah */}
        <div className="flex justify-center md:justify-end items-center mt-10 gap-2 border-t pt-6">
           <button className="w-8 h-8 flex items-center justify-center border rounded text-gray-400">{'<'}</button>
           {[1, 2, 3].map(num => (
             <button key={num} className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium ${num === 1 ? 'bg-[#F39C12] text-white' : 'text-gray-500 border'}`}>
               {num}
             </button>
           ))}
           <button className="w-8 h-8 flex items-center justify-center border rounded text-gray-400">{'>'}</button>
        </div>

      </div>
    </section>
  );
};

export default OrderlistPesanan;