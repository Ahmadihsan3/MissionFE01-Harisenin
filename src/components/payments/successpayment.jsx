import React from 'react';
import HeaderBeranda from '../Header'; // Pastikan path dan nama import sesuai
import FooterBeranda from '../Footer';
import { useNavigate } from 'react-router-dom';
import Pesanan from '../Pesanan/BerandaPesanan';

const SuccessPayments = () => {
    const navigate = useNavigate();

    const pesanan = () => {
        navigate('/pesanan'); // Arahkan ke halaman Product
    };
    // Simpan konten stepper ke dalam variabel agar kode lebih rapi
    const stepperContent = (
        <div className="flex items-center space-x-3">
            {/* Step 1: Pilih Metode (Selesai) */}
            <div className="flex items-center">
                <div className="w-5 h-5 bg-[#3ECF4C] rounded-full flex items-center justify-center text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                </div>
                <span className="ml-2 text-[10px] md:text-xs font-medium text-gray-500">Pilih Metode</span>
            </div>
            <div className="w-8 h-[1px] bg-[#3ECF4C]"></div>

            {/* Step 2: Bayar (Selesai) */}
            <div className="flex items-center">
                <div className="w-5 h-5 bg-[#3ECF4C] rounded-full flex items-center justify-center text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                </div>
                <span className="ml-2 text-[10px] md:text-xs font-medium text-gray-500">Bayar</span>
            </div>
            <div className="w-8 h-[1px] bg-[#3ECF4C]"></div>

            {/* Step 3: Selesai */}
            <div className="flex items-center">
                <div className="w-5 h-5 border border-[#3ECF4C] rounded-full flex items-center justify-center">
                    <div className="w-2.5 h-2.5 bg-[#3ECF4C] rounded-full"></div>
                </div>
                <span className="ml-2 text-[10px] md:text-xs font-bold text-black">Selesai</span>
            </div>
        </div>
    );

    return (
        <div className="bg-[#FCFBE9] min-h-screen flex flex-col font-sans">
            {/* PANGGIL DENGAN PROP stepper */}
            <HeaderBeranda stepper={stepperContent} />

            <div className="flex-grow flex items-center justify-center px-4 py-12">
                <div className="bg-white p-10 md:p-14 rounded-2xl shadow-sm border border-gray-50 max-w-xl w-full text-center">
                    <div className="flex justify-center mb-8">
                        <img 
                            src="/assets/success.png" // Pastikan path gambar benar
                            alt="Payment Success" 
                            className="w-64 md:w-80 h-auto"
                        />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        Pembayaran Berhasil!
                    </h2>
                    
                    <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-10 max-w-sm mx-auto">
                        Silakan cek email kamu untuk informasi lebih lanjut. Hubungi kami jika ada kendala.
                    </p>

                    <button className="bg-[#3ECF4C] hover:bg-[#36b843] text-white font-bold py-3 px-10 rounded-xl transition-all shadow-md active:scale-95" onClick={pesanan}>
                        Lihat Detail Pesanan
                    </button>
                </div>
            </div>

            <FooterBeranda />
        </div>
    );
}

export default SuccessPayments;