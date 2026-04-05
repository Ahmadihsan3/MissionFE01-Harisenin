// src/components/Allproduct.js
import React, { useState } from 'react';
import Header from '../Header';
import GridBeranda from './Grid-Beranda';
import FooterBeranda from '../Footer';
import FilterBeranda from './Filter-beranda';

const Allproduct = () => {
    // State untuk menyimpan nilai filter
    const [selectedFields, setSelectedFields] = useState({
        bidangStudi: [],
        harga: [],
        durasi: [],
    });

    // Fungsi untuk menangani perubahan filter
    const handleFieldChange = (category, value) => {
        setSelectedFields(prevState => {
            const newCategory = prevState[category];
            const updatedCategory = newCategory.includes(value)
                ? newCategory.filter(item => item !== value)
                : [...newCategory, value];

            return { ...prevState, [category]: updatedCategory };
        });
    };

    // Fungsi untuk mereset filter
    const resetFilters = () => {
        setSelectedFields({ bidangStudi: [], harga: [], durasi: [] });
    };

    return (
        <div className="bg-[#FFFDF3]">
            <Header />
            {/* Title and Description Section */}
            <section className="container mx-auto pt-16 px-10">
                <div className="mb-8 text-left">
                    <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900 leading-tight">
                        Koleksi Video Pembelajaran Unggulan
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
                    </p>
                </div>
            </section>

            {/* Filter and Grid Section */}
            <section className="container mx-auto pt-8 pb-8 px-10">
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Filter Section */}
                    <FilterBeranda />

                    {/* Grid Beranda */}
                    <div className="w-full md:w-3/4 bg-white p-6 rounded-lg shadow-md">
                        <GridBeranda filters={selectedFields} /> {/* Passing the selected filters */}
                    </div>
                </div>
            </section>

            <FooterBeranda />
        </div>
    );
};

export default Allproduct;
