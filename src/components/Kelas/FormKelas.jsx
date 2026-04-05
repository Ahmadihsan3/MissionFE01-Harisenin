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

  useEffect(() => {
    if (isEdit) {
      api.get(`/${id}`)
        .then(res => setFormData(res.data))
        .catch(err => alert("Gagal mengambil data"));
    }
  }, [id, isEdit]);

  // --- FUNGSI KOMPRES OTOMATIS SUPAYA BISA TERSIMPAN ---
  const handleFileChange = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          
          // Lebar 600px sudah sangat cukup untuk tampilan card dan tetap tajam
          const MAX_WIDTH = 600; 
          const scaleSize = MAX_WIDTH / img.width;
          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scaleSize;

          const ctx = canvas.getContext('2d');
          // Mengaktifkan smoothing agar gambar tidak pecah saat di-resize
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          // Simpan sebagai JPEG kualitas 0.7 (70%) agar file kecil tapi jernih
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
          setFormData({ ...formData, [field]: compressedBase64 });
        };
      };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isEdit) {
        await api.put(`/${id}`, formData);
      } else {
        await api.post('/', formData);
      }
      alert("Data berhasil disimpan!");
      navigate('/kelas');
    } catch (error) {
      // Jika masih error 413, berarti file asli terlalu raksasa, beri peringatan
      if (error.response && error.response.status === 413) {
        alert("Gagal! Ukuran gambar masih terlalu besar untuk server. Coba gambar lain.");
      } else {
        alert("Gagal menyimpan data ke MockAPI");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF3] p-4 md:p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border p-6 md:p-10">
        <h2 className="text-2xl font-bold mb-8 text-gray-800 border-b pb-4">
          {isEdit ? '📝 Edit Data Produk' : '🚀 Tambah Produk Baru'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold mb-2 text-gray-500 uppercase">Judul Produk (Title)</label>
              <input className="w-full border p-3 rounded-xl bg-gray-50 focus:bg-white outline-orange-400 transition-all" 
                type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold mb-2 text-gray-500 uppercase">Deskripsi (Subtitle)</label>
              <textarea className="w-full border p-3 rounded-xl bg-gray-50 focus:bg-white outline-orange-400 h-28 transition-all" 
                required value={formData.subtitle} onChange={e => setFormData({...formData, subtitle: e.target.value})} />
            </div>

            <div>
              <label className="block text-xs font-bold mb-2 text-gray-500 uppercase">Harga (Price)</label>
              <input className="w-full border p-3 rounded-xl bg-gray-50 focus:bg-white outline-orange-400" 
                type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>

            <div>
              <label className="block text-xs font-bold mb-2 text-gray-500 uppercase">Rating (1-100)</label>
              <input className="w-full border p-3 rounded-xl bg-gray-50 focus:bg-white outline-orange-400" 
                type="number" required value={formData.rating} onChange={e => setFormData({...formData, rating: e.target.value})} />
            </div>
          </div>

          {/* Section 2: Banner Image */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200">
            <label className="block text-xs font-bold mb-4 text-gray-700 uppercase">🖼️ Gambar Produk (Image)</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="w-full border p-3 rounded-xl bg-white outline-orange-400" 
                type="text" placeholder="Masukkan Link Gambar..." value={formData.image} 
                onChange={e => setFormData({...formData, image: e.target.value})} />
              <input className="w-full bg-white border p-2.5 rounded-xl text-sm file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:bg-orange-50 file:text-orange-700 font-semibold" 
                type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'image')} />
            </div>
            {formData.image && (
              <div className="mt-4">
                <img src={formData.image} className="h-32 w-52 object-cover rounded-lg border shadow-sm" alt="Preview Banner" />
              </div>
            )}
          </div>

          {/* Section 3: Instruktur */}
          <div className="border-t pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold mb-2 text-gray-500 uppercase">Nama Instruktur</label>
              <input className="w-full border p-3 rounded-xl bg-gray-50 focus:bg-white outline-orange-400" 
                type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold mb-2 text-gray-500 uppercase">Pekerjaan</label>
              <input className="w-full border p-3 rounded-xl bg-gray-50 focus:bg-white outline-orange-400" 
                type="text" required value={formData.job} onChange={e => setFormData({...formData, job: e.target.value})} />
            </div>
            
            <div className="md:col-span-2 bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200">
              <label className="block text-xs font-bold mb-4 text-gray-700 uppercase">👤 Foto Profil Instruktur (Avatar)</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input className="w-full border p-3 rounded-xl bg-white outline-orange-400" 
                  type="text" placeholder="Masukkan Link Avatar..." value={formData.avatar} 
                  onChange={e => setFormData({...formData, avatar: e.target.value})} />
                <input className="w-full bg-white border p-2.5 rounded-xl text-sm file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:bg-green-50 file:text-green-700 font-semibold" 
                  type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'avatar')} />
              </div>
              {formData.avatar && (
                <div className="mt-4">
                  <img src={formData.avatar} className="h-20 w-20 object-cover rounded-full border-2 border-white shadow-md" alt="Preview Avatar" />
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-4 pt-6">
            <button disabled={submitting} type="submit" 
              className={`flex-1 py-4 rounded-2xl font-bold text-white shadow-lg transition-all ${submitting ? 'bg-gray-400' : 'bg-[#2ECC71] hover:bg-green-600'}`}>
              {submitting ? '♻️ Sedang Mengompres & Menyimpan...' : 'Simpan Perubahan'}
            </button>
            <button type="button" onClick={() => navigate('/kelas')} 
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 py-4 rounded-2xl font-bold transition-all">
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormKelas;