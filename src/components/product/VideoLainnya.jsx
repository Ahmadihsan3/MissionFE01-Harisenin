import React from 'react';
import GridProduct from './grid-product';

const VideoLainnya = () => {
    return (
        <div>
            <h4 className="text-xl font-bold mb-4">Video Pembelajaran Terkait Lainnya</h4>
            <p>Ekspansi Pengetahuan Anda dengan Rekomendasi Spesial Kami!</p>

            {/* Container dengan scroll horizontal */}
            <div className="overflow-x-auto py-4">
                <div className="flex space-x-6 w-max"> {/* Flexbox untuk grid horisontal, w-max agar lebar sesuai konten */}
                    {/* Mengambil data dari GridProduct */}
                    <GridProduct limit={9} /> {/* Menentukan jumlah item yang akan ditampilkan */}
                </div>
            </div>
        </div>
    );
}

export default VideoLainnya;
