import React from 'react';
import Headers from '../Header';
import FooterBeranda from '../Footer';
import PenawaranProduct from '../product/penawaran-product';
import PaymentMethods from './payementmethod';
import RingkasanPesanan from './ringkasanpesanan';

const BerandaPayments = () => {
    return (
        <div className="bg-[#FFFDF3] min-h-screen">
            <Headers />

            {/* Container utama dengan padding atas-bawah */}
            <div className="container mx-auto px-4 md:px-8 lg:px-16 py-10">
                
            {/* Grid Wrapper */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* KOLOM KANAN (Penawaran) - Sekarang jadi yang pertama di mobile */}
                <div className="lg:col-span-1 lg:order-2 top-10 order-1">
                    <PenawaranProduct />
                </div>

                {/* KOLOM KIRI (Metode & Ringkasan) - Jadi yang kedua di mobile */}
                <div className="lg:col-span-2 lg:order-1 space-y-8 order-2">
                    <section>
                        <PaymentMethods />
                    </section>

                    <section>
                        <RingkasanPesanan />
                    </section>
                </div>

            </div>
            </div>

            <FooterBeranda />
        </div>
    );
}

export default BerandaPayments;