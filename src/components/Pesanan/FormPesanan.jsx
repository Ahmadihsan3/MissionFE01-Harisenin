import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addOrderLocal, updateOrderLocal } from '../../store/redux/dataSlice'; 
import api from '../api'; 

const FormPesanan = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isEdit = Boolean(id);
  const [submitting, setSubmitting] = useState(false);
  const [classList, setClassList] = useState([]);

  const existingOrder = useSelector((state) => 
    state.apiStore.list.find((item) => item.id === parseInt(id))
  );

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '', 
    className: '',
    totalPrice: '',
    paymentMethod: '',
    status: 'Pending',
    orderDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    api.get('/product').then(res => setClassList(res.data)).catch(() => {});
    if (isEdit && existingOrder) {
      setFormData(existingOrder);
    }
  }, [id, isEdit, existingOrder]);

  // Helper Format Rupiah untuk Preview di bawah Input
  const formatRupiah = (angka) => {
    if (!angka) return "Rp 0";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.customerPhone.length < 10) {
      alert("⚠️ Nomor WhatsApp minimal harus 10 digit!");
      return;
    }

    setSubmitting(true);

    const payload = {
      ...formData,
      id: isEdit ? parseInt(id) : Date.now(),
      totalPrice: Number(formData.totalPrice),
    };

    if (isEdit) {
      dispatch(updateOrderLocal(payload));
      alert("✅ Pesanan Berhasil Diperbarui!");
    } else {
      dispatch(addOrderLocal(payload));
      alert("🚀 Pesanan Baru Berhasil Ditambahkan!");
    }
    navigate('/pesanan');
  };

  return (
    <div className="min-h-screen bg-[#F3F7FF] p-4 md:p-10 font-sans text-gray-800">
      <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-blue-50">
        
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white shadow-lg">
          <h2 className="text-3xl font-black uppercase tracking-tight">
            {isEdit ? '📑 Edit Transaksi' : '🛒 Buat Pesanan Baru'}
          </h2>
          <p className="text-blue-100 text-sm mt-2 font-medium">Lengkapi detail pelanggan dan sesuaikan nominal pembayaran.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-12 space-y-10">
          
          {/* 01. IDENTITAS PEMBELI */}
          <div className="space-y-6">
            <h3 className="text-blue-600 font-black text-xs tracking-[0.2em] uppercase border-b-2 border-blue-50 pb-2 w-fit">01. Identitas Pembeli</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">Nama Lengkap</label>
                <input className="input-order" type="text" required value={formData.customerName} onChange={e => setFormData({...formData, customerName: e.target.value})} placeholder="Contoh: Ahmad Ihsan" />
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">WhatsApp (Min. 10 Angka)</label>
                <div className="relative">
                  <input 
                    className="input-order pl-14" 
                    type="text" 
                    inputMode="numeric"
                    required 
                    value={formData.customerPhone} 
                    onChange={e => setFormData({...formData, customerPhone: e.target.value.replace(/\D/g, '')})} 
                    placeholder="81234567890" 
                  />
                </div>
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">Email Aktif</label>
                <input className="input-order" type="email" required value={formData.customerEmail} onChange={e => setFormData({...formData, customerEmail: e.target.value})} placeholder="ahmadihsan@example.com" />
              </div>
            </div>
          </div>

          {/* 02. INFORMASI PEMBAYARAN */}
          <div className="space-y-6">
            <h3 className="text-blue-600 font-black text-xs tracking-[0.2em] uppercase border-b-2 border-blue-50 pb-2 w-fit">02. Informasi Pembayaran</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">Program Kelas</label>
                <select className="input-order bg-white appearance-none cursor-pointer" required value={formData.className} onChange={e => {
                    const selected = classList.find(c => c.title === e.target.value);
                    setFormData({...formData, className: e.target.value, totalPrice: selected ? selected.price : ''});
                  }}>
                  <option value="">-- Pilih Program Kelas --</option>
                  {classList.map(item => <option key={item.id} value={item.title}>{item.title}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">Metode Pembayaran</label>
                <select className="input-order bg-white appearance-none cursor-pointer" required value={formData.paymentMethod} onChange={e => setFormData({...formData, paymentMethod: e.target.value})}>
                  <option value="">-- Pilih Metode --</option>
                  <option value="Transfer Bank">🏦 Transfer Bank</option>
                  <option value="E-Wallet">📱 E-Wallet (OVO/Dana)</option>
                  <option value="Kartu Kredit">💳 Kartu Kredit</option>
                  <option value="Gerai Retail">🏪 Alfamart / Indomaret</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">Status</label>
                <select className="input-order bg-white font-bold" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option value="Pending">🕒 Menunggu Pembayaran</option>
                  <option value="Selesai">✅ Pembayaran Berhasil</option>
                </select>
              </div>

              {/* FIELD TOTAL BAYAR - SEKARANG BISA DIEDIT MANUAL */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">Total Bayar (IDR)</label>
                <div className="relative">
                  <input 
                    className="input-order font-black text-blue-600 text-xl pr-16" 
                    type="number" 
                    required 
                    value={formData.totalPrice} 
                    onChange={e => setFormData({...formData, totalPrice: e.target.value})} 
                    placeholder="Masukkan nominal"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-gray-300">IDR</div>
                </div>
                <div className="mt-2 flex justify-between items-center px-2">
                   <p className="text-[11px] font-bold text-blue-500 italic">
                    Preview: {formatRupiah(formData.totalPrice)}
                   </p>
                   <p className="text-[9px] text-gray-400 italic">*Nominal bisa diedit manual jika ada diskon</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-5 pt-6">
            <button type="submit" disabled={submitting} className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-[1.5rem] font-black text-lg shadow-xl shadow-blue-100 transition-all active:scale-[0.98] uppercase tracking-widest">
              {isEdit ? 'Simpan Perubahan' : 'Konfirmasi Pesanan'}
            </button>
            <button type="button" onClick={() => navigate('/pesanan')} className="flex-1 bg-gray-100 text-gray-500 py-5 rounded-[1.5rem] font-bold hover:bg-gray-200 transition-all uppercase tracking-widest">Kembali</button>
          </div>
        </form>
      </div>

      <style>{`
        .input-order {
          width: 100%; border: 2px solid #F3F4F6; padding: 1.1rem; border-radius: 1.2rem; outline: none; transition: all 0.3s; background: #ffffff; font-size: 0.95rem; font-weight: 600;
        }
        .input-order:focus { border-color: #2563EB; box-shadow: 0 0 0 5px rgba(37, 99, 235, 0.1); }
        input::-webkit-outer-spin-button, input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      `}</style>
    </div>
  );
};

export default FormPesanan;