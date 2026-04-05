import React from 'react';

const OrderlistProfil = () => {
  return (
    <section className="flex-1">
      <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        {/* Bagian Foto Profil */}
        <div className="flex items-center gap-6 mb-10 border-b border-gray-50 pb-8">
          <div className="w-20 h-24 rounded-lg overflow-hidden bg-gray-200">
            <img 
              src="assets/profile.png" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 leading-tight">Jennie Ruby Jane</h3>
            <p className="text-sm text-gray-500 mb-2">rubyjane@gmail.com</p>
            <button className="text-orange-500 text-xs font-bold hover:underline">Ganti Foto Profil</button>
          </div>
        </div>

        {/* Formulir Input Sejajar Satu Baris */}
        <div className="flex flex-wrap md:flex-nowrap items-center gap-4 mb-10">
          
          {/* Nama Lengkap */}
          <div className="flex-grow relative min-w-[200px]">
            <label className="absolute -top-2 left-3 bg-white px-1 text-[10px] text-green-500 font-bold z-10">Nama Lengkap</label>
            <input 
              type="text" 
              defaultValue="Jennie Ruby Jane"
              className="w-full border-2 border-green-500 rounded-lg px-4 py-3 text-sm focus:outline-none"
            />
          </div>

          {/* E-Mail */}
          <div className="flex-grow relative min-w-[200px]">
            <label className="absolute -top-2 left-3 bg-white px-1 text-[10px] text-gray-400 font-bold z-10">E-Mail</label>
            <input 
              type="email" 
              defaultValue="rubyjane@gmail.com"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none"
            />
          </div>

          {/* No. Hp (Kode + Input) */}
          <div className="flex gap-2 flex-grow min-w-[250px]">
            {/* Kode Negara */}
            <div className="w-20 relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-[10px] text-gray-400 font-bold z-10">Kode</label>
              <div className="relative">
                <select className="w-full border border-gray-200 rounded-lg px-2 py-3 text-sm appearance-none bg-white focus:outline-none cursor-pointer">
                  <option>+62</option>
                </select>
                <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
                  <span className="text-[8px] text-gray-400">▼</span>
                </div>
              </div>
            </div>
            {/* Input HP */}
            <div className="flex-grow relative">
              <label className="absolute -top-2 left-3 bg-white px-1 text-[10px] text-gray-400 font-bold z-10">No. Hp</label>
              <input 
                type="text" 
                defaultValue="81234567890"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Tombol Simpan */}
        <div className="flex justify-end mt-4">
          <button className="bg-[#4ade80] text-white px-10 py-3 rounded-xl text-sm font-bold hover:bg-green-500 transition-colors shadow-lg shadow-green-100">
            Simpan
          </button>
        </div>
      </div>
    </section>
  );
};

export default OrderlistProfil;