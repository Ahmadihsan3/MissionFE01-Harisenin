import React from 'react';
import Headers from './Header';
import FooterBeranda from './Footer';
import DeskripsiProduct from './product/deskripsi-product';
import PenawaranProduct from './product/penawaran-product';
import BelajarProduct from './product/belajarProduct';
import IsiProduct from './product/isiProduct';
import RatingProduct from './product/ratingProduct';
import VideoLainnya from './product/VideoLainnya';

const Product = () => {
    return (
        <div className="bg-[#FFFDF3]">
            <Headers />
            <div className="px-4 sm:px-6 md:px-8 lg:px-12 mb-10">
                {/* Bagian Hero Banner */}
                <section className="relative bg-cover bg-center py-16 rounded-xl overflow-hidden mt-8 mb-8 sm:mt-10 lg:mt-16" style={{ backgroundImage: "url('/assets/beranda.jpg')" }}>
                    <div className="absolute inset-0 bg-black opacity-70"></div>
                    <div className="relative container mx-auto px-4 md:px-6 lg:px-10 pt-12 text-left text-white">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Gapai Karier Impianmu sebagai Seorang <br /> UI/UX Designer & Product Manager
                        </h1>
                        <p className="text-gray-200 mb-8 text-xl sm:text-base font-semibold lg:text-lg leading-relaxed">
                            Belajar bersama tutor profesional di Video Course. <br /> Kapanpun, dimanapun
                        </p>
                        <div className="text-yellow-500">
                            <span className="text-xl">★★★★☆</span>
                            <span className="text-white underline ml-2">3.5</span>
                            <span className="text-white underline ml-1">(86)</span>
                        </div>
                    </div>
                </section>

                {/* Layout untuk DeskripsiProduct, PenawaranProduct, dan BelajarProduct */}
                <div className="container px-4 max-w-full">
                    <div className="flex flex-col lg:flex-row gap-6 justify-center">
                        {/* Penawaran Product (Sisi Kanan) */}
                        <div className="max-w-full lg:max-w-[396px] w-full order-1 lg:order-2">
                            <PenawaranProduct />
                        </div>

                        {/* Deskripsi Product dan Belajar Product (Sisi Kiri) */}
                        <div className="flex-1 flex flex-col max-w-full w-full order-2 lg:order-1">
                            <div className="mb-6">
                                <DeskripsiProduct />
                            </div>
                            <div className="mb-6">
                                <BelajarProduct />
                            </div>
                            <div className="mb-6">
                                <IsiProduct />
                            </div>
                            <div className="mb-6">
                                <RatingProduct />
                            </div>
                        </div>
                    </div>

                    {/* Video Lainnya Section */}
                    <div className="mt-8">
                        <VideoLainnya />
                    </div>
                </div>
            </div>
            <FooterBeranda />
        </div>
    );
};

export default Product;
