import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api'; 

const FormKelas = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',     
    avatar: '',   
    job: '',      
    price: '',    
    image: '',    
    title: '',    
    subtitle: '', 
    rating: ''    
  });

  // 1. Fetch data jika dalam mode edit
  useEffect(() => {
    if (isEdit) {
      api.get(`/product/${id}`)
        .then(res => setFormData(res.data))
        .catch(() => alert("Gagal mengambil data dari server. Pastikan API aktif."));
    }
  }, [id, isEdit]);

  // 2. Logika Visual Bintang (Skala 0-100 ke 5 Bintang)
  const renderStars = (val) => {
    const num = Number(val);
    if (isNaN(num) || num <= 0) return <span className="text-gray-400 text-xs italic">Belum ada rating</span>;
    
    const starsValue = Math.min(Math.max(num / 20, 0), 5); 
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(starsValue)) {
        stars.push(<span key={i} className="text-yellow-400 text-xl">★</span>);
      } else if (i === Math.ceil(starsValue) && starsValue % 1 !== 0) {
        stars.push(
          <span key={i} className="text-yellow-400 text-xl relative inline-block">
            <span className="text-gray-200">★</span>
            <span className="absolute left-0 top-0 overflow-hidden w-1/2">★</span>
          </span>
        );
      } else {
        stars.push(<span key={i} className="text-gray-200 text-xl">★</span>);
      }
    }
    return (
      <div className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100 w-fit">
        {stars} 
        <span className="text-xs font-black text-gray-500 ml-2">{(starsValue).toFixed(1)}/5</span>
      </div>
    );
  };

  // 3. Logika Kompresi Gambar ke Base64
  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = fieldName === 'avatar' ? 200 : 800; // Banner lebih lebar
          const scaleSize = MAX_WIDTH / img.width;
          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scaleSize;
          
          const ctx = canvas.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          
          setFormData(prev => ({ ...prev, [fieldName]: canvas.toDataURL('image/jpeg', 0.8) }));
        };
      };
    }
  };

  // 4. Submit ke MockAPI
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Pastikan price dan rating dikirim sebagai angka, bukan string
    const payload = {
      ...formData,
      price: Number(formData.price),
      rating: Number(formData.rating)
    };

    try {
      if (isEdit) {
        await api.put(`/product/${id}`, payload);
        alert("✨ Perubahan berhasil disimpan!");
      } else {
        await api.post('/product', payload);
        alert("🚀 Kelas baru berhasil diterbitkan!");
      }
      navigate('/kelas');
    } catch (error) {
      console.error(error);
      alert("❌ Gagal terhubung ke MockAPI. Periksa koneksi atau kuota API.");
    } finally {
      setSubmitting(false);
    }
  };

  // Fungsi Helper untuk tampilan input Base64 agar rapi
  const getDisplayValue = (val) => {
    if (!val) return "";
    return val.startsWith('data:image') ? "[File Lokal Terdeteksi]" : val;
  };

  return (
    <div className="min-h-screen bg-[#FFFDF3] p-4 md:p-10 font-sans text-gray-800">
      <div className="max-w-4xl mx-auto bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden">
        
        {/* Header Dinamis */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-8 text-white shadow-lg">
          <h2 className="text-3xl font-black flex items-center gap-3">
            {isEdit ? '📝 Edit Data Kelas' : '🚀 Tambah Kelas Baru'}
          </h2>
          <p className="text-orange-100 text-sm mt-2 font-medium">Lengkapi parameter di bawah untuk sinkronisasi otomatis ke MockAPI.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-12 space-y-12">
          
          {/* BAGIAN 1: PROFIL PENGAJAR */}
          <div className="space-y-8">
            <h3 className="text-orange-600 font-black text-xs tracking-[0.2em] uppercase border-b-2 border-orange-100 pb-2 w-fit">
              01. Identitas Pengajar
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Nama Lengkap</label>
                <input className="input-style" type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Contoh: Ahmad Ihsan" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Spesialisasi / Pekerjaan</label>
                <input className="input-style" type="text" required value={formData.job} onChange={e => setFormData({...formData, job: e.target.value})} placeholder="Contoh: IT Support Engineer" />
              </div>
              
              <div className="md:col-span-2 flex items-center gap-6 bg-orange-50/30 p-6 rounded-[1.5rem] border-2 border-dashed border-orange-100 transition-all hover:bg-orange-50">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-white border-4 border-white shadow-xl flex-shrink-0">
                  <img src={formData.avatar || 'https://via.placeholder.com/150?text=User'} className="w-full h-full object-cover" alt="Avatar" />
                </div>
                <div className="flex-1 space-y-4">
                  <input 
                    className="w-full text-xs p-3 border-2 border-gray-100 rounded-xl bg-white focus:border-orange-400 outline-none transition-all font-mono" 
                    type="text" 
                    value={getDisplayValue(formData.avatar)} 
                    onChange={e => setFormData({...formData, avatar: e.target.value})} 
                    placeholder="URL Avatar (Opsional jika upload lokal)..." 
                  />
                  <label className="text-xs font-black bg-orange-500 text-white px-6 py-3 rounded-xl cursor-pointer hover:bg-orange-600 transition-all inline-block shadow-lg shadow-orange-200 uppercase tracking-wider active:scale-95">
                    Ganti Foto Profil
                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'avatar')} />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* BAGIAN 2: KONTEN KELAS */}
          <div className="space-y-8">
            <h3 className="text-orange-600 font-black text-xs tracking-[0.2em] uppercase border-b-2 border-orange-100 pb-2 w-fit">
              02. Informasi Kursus
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Judul Utama Kelas</label>
                <input className="input-style" type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="Contoh: Mastering React for Beginners" />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Sub-deskripsi Singkat</label>
                <input className="input-style" type="text" required value={formData.subtitle} onChange={e => setFormData({...formData, subtitle: e.target.value})} placeholder="Contoh: Pelajari fundamental hingga deployment" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Harga (Rupiah)</label>
                <input className="input-style" type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="Contoh: 500000" />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Rating Kepuasan (0-100)</label>
                <input className="input-style" type="number" min="0" max="100" required value={formData.rating} onChange={e => setFormData({...formData, rating: e.target.value})} placeholder="Input angka 0-100" />
                <div className="mt-1">{renderStars(formData.rating)}</div>
              </div>

              <div className="md:col-span-2 bg-gray-50/50 p-6 rounded-[1.5rem] border-2 border-dashed border-gray-200 hover:border-orange-200 transition-all">
                <label className="block text-[10px] font-black text-gray-400 mb-4 uppercase tracking-widest">Banner Visual Kelas</label>
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="w-full lg:w-56 aspect-video rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-white flex-shrink-0">
                    <img src={formData.image || 'https://via.placeholder.com/400x225?text=Banner'} className="w-full h-full object-cover" alt="Banner" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <input 
                      className="w-full text-xs p-3 border-2 border-gray-100 rounded-xl bg-white focus:border-orange-400 outline-none transition-all font-mono" 
                      type="text" 
                      value={getDisplayValue(formData.image)} 
                      onChange={e => setFormData({...formData, image: e.target.value})} 
                      placeholder="URL Gambar Banner..." 
                    />
                    <label className="text-xs font-black bg-white text-orange-600 border-2 border-orange-500 px-6 py-3 rounded-xl cursor-pointer hover:bg-orange-500 hover:text-white transition-all inline-block shadow-sm uppercase active:scale-95">
                      Pilih Banner Baru
                      <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'image')} />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TOMBOL AKSI */}
          <div className="flex flex-col md:flex-row gap-5 pt-8">
            <button type="submit" disabled={submitting} className="flex-[2] bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-[1.2rem] font-black text-lg shadow-xl shadow-orange-100 transition-all hover:-translate-y-1 active:scale-[0.98] disabled:bg-gray-300 disabled:shadow-none uppercase tracking-widest">
              {submitting ? '♻️ Sedang Mengirim...' : isEdit ? 'Simpan Perubahan' : 'Terbitkan Kelas'}
            </button>
            <button type="button" onClick={() => navigate('/kelas')} className="flex-1 bg-gray-100 text-gray-500 py-5 rounded-[1.2rem] font-bold hover:bg-gray-200 transition-all uppercase tracking-widest">
              Kembali
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .input-style {
          width: 100%;
          border: 2px solid #F3F4F6;
          padding: 1.1rem;
          border-radius: 1rem;
          outline: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: #ffffff;
          font-size: 0.95rem;
          font-weight: 500;
        }
        .input-style:focus {
          border-color: #F97316;
          box-shadow: 0 0 0 5px rgba(249, 115, 22, 0.1);
        }
        .input-style::placeholder {
          color: #9CA3AF;
          font-weight: 400;
        }
      `}</style>
    </div>
  );
};

export default FormKelas;