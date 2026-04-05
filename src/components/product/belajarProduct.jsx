import React from 'react';

const BelajarProduct = () => {
    return (
        <div className="py-16 bg-[#FFFDF3]">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl">
                <div className="border rounded-lg bg-white p-6 sm:p-8">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900">Belajar bersama Tutor Profesional</h2>
                    <div className="flex flex-col sm:flex-row gap-8">
                        {/* Card pertama */}
                        <div className="flex-1 p-6 rounded-xl border border-gray-300 shadow-md">
                            <div className="flex items-start">
                                {/* Gambar Tutor di kiri */}
                                <img src="/assets/avatar-grid1.png" alt="Tutor 1" className="h-12 w-12 object-cover rounded-full mr-3" />
                                
                                {/* Teks di sebelah kanan */}
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800">Gregorius Ediki L. Lavanto</h3>
                                    <p className="text-gray-600 text-sm">Senior Talent Acquisition di <span className='font-bold'>Wings Group</span> </p>
                                </div>
                            </div>
                            <p className="text-gray-600 mt-4">
                                Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.
                            </p>
                        </div>

                        {/* Card kedua */}
                        <div className="flex-1 p-6 rounded-xl border border-gray-300 shadow-md">
                            <div className="flex items-start">
                                {/* Gambar Tutor di kiri */}
                                <img src="/assets/avatar-grid2.png" alt="Tutor 2" className="h-16 w-16 object-cover rounded-full mr-4" />
                                
                                {/* Teks di sebelah kanan */}
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800">Gregorius Ediki L. Lavanto</h3>
                                    <p className="text-gray-600">Senior Talent Acquisition di Wings Group</p>
                                </div>
                            </div>
                            <p className="text-gray-600 mt-4">
                                Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BelajarProduct;
