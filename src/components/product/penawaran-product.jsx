import React from 'react';
import { useNavigate } from 'react-router-dom';

const PenawaranProduct = () => {
    const navigate = useNavigate();

    const handleGridItemClick = () => {
        navigate('/payments'); // Arahkan ke halaman Product
    };


    return (
        <div className="bg-white p-8 rounded-xl border border-gray-300 shadow-md flex flex-col justify-between max-w-[90%] sm:max-w-[600px] lg:max-w-[700px] mx-auto">
            <div>
                <img src="./assets/grid 1.png" alt="" />
                <h3 className="text-xl font-semibold text-gray-900">Gapai Karier Impianmu sebagai <br /> Seorang UI/UX Designer & Product <br /> Manager.</h3>
                <div className="mt-4 flex items-center justify-between space-x-4">
                    {/* Harga Asli */}
                    <p className="text-2xl text-green-500 font-bold mr-2">Rp 250K
                        <span className="line-through text-gray-500 ml-2"> Rp 500K</span>
                    </p>
                    {/* Diskon */}
                    <div className="bg-[#FFBD3A] text-white px-4 py-2 rounded-lg border border-[#FFBD3A]">
                        <p className="text-xs">Diskon 50%</p>
                    </div>
                </div>
                <p className="text-[#0980E2] text-2xl font-normal mt-2">Penawaran spesial tersisa 2 hari lagi!</p>
            </div>
            <button className="bg-green-500 text-white py-3 font-semibold text-xl rounded-md hover:bg-green-600 mt-4" onClick={handleGridItemClick}>
                Beli Sekarang
            </button>
            <div>
                {/* Kelas ini Sudah Termasuk */}
                <p className='text-black font-semibold text-xl mt-5'>Kelas ini Sudah Termasuk</p>
            <div>

            <ul className="grid grid-cols-2 gap-y-4 gap-x-8 md:gap-x-16 max-w-lg">
                {/* Row 1 */}
                <li className="flex items-center text-gray-500 text-lg">
                <img src="./assets/file_check.png" alt="Ujian Akhir" className="mr-3 w-6 h-6" />
                <span>Ujian Akhir</span>
                </li>
                <li className="flex items-center text-gray-500 text-lg">
                <img src="./assets/video.png" alt="Video" className="mr-3 w-6 h-6" />
                <span>49 Video</span>
                </li>

                {/* Row 2 */}
                <li className="flex items-center text-gray-500 text-lg">
                <img src="/assets/book2.png" alt="Dokumen" className="mr-3 w-6 h-6" />
                <span>7 Dokumen</span>
                </li>
                <li className="flex items-center text-gray-500 text-lg">
                <img src="/assets/sertifikat.png" alt="Sertifikat" className="mr-3 w-6 h-6" />
                <span>Sertifikat</span>
                </li>

                {/* Row 3 */}
                <li className="flex items-center text-gray-500 text-lg">
                <img src="/assets/pretest.png" alt="Pretest" className="mr-3 w-6 h-6" />
                <span>Pretest</span>
                </li>
            </ul>

            {/* Bahasa Section */}
            <div className="mt-8">
                <h3 className="font-bold text-gray-800 mb-4">Bahasa Pengantar</h3>
                <div className="flex items-center text-gray-500 text-lg">
                <img src="/assets/globe.png" alt="Language" className="mr-3 w-6 h-6" />
                <span>Bahasa Indonesia</span>
                </div>
            </div>
            </div>
            </div>
        </div>
    );
}

export default PenawaranProduct;
