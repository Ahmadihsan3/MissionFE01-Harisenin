import React, { useState } from 'react';
import { FiRefreshCcw, FiChevronDown, FiChevronUp, FiBookOpen, FiTag, FiClock } from 'react-icons/fi';

const FilterBeranda = () => {
    const [selectedFields, setSelectedFields] = useState({
        bidangStudi: [],
        harga: [],
        durasi: [],
    });

    const handleFieldChange = (category, value) => {
        setSelectedFields(prevState => {
            const newCategory = prevState[category];
            const updatedCategory = newCategory.includes(value)
                ? newCategory.filter(item => item !== value)  // Dihapus jika sudah terpilih
                : [...newCategory, value]; // Ditambahkan jika belum terpilih

            return { ...prevState, [category]: updatedCategory };
        });
    };

    const resetFilters = () => {
        setSelectedFields({ bidangStudi: [], harga: [], durasi: [] });
    };

    const [isBidangDropdownVisible, setIsBidangDropdownVisible] = useState(false);
    const [isHargaDropdownVisible, setIsHargaDropdownVisible] = useState(false);
    const [isDurasiDropdownVisible, setIsDurasiDropdownVisible] = useState(false);

    const toggleBidangDropdown = () => setIsBidangDropdownVisible(!isBidangDropdownVisible);
    const toggleHargaDropdown = () => setIsHargaDropdownVisible(!isHargaDropdownVisible);
    const toggleDurasiDropdown = () => setIsDurasiDropdownVisible(!isDurasiDropdownVisible);

    return (
        <div className="w-full md:w-1/4 bg-white p-6 rounded-lg shadow-md max-h-[580px] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-700">Filter</h2>
                <button onClick={resetFilters} className="flex items-center text-red-500 text-sm">
                    <FiRefreshCcw className="mr-2" /> Reset
                </button>
            </div>

            <div className="space-y-6">
                {/* Bidang Studi Filter */}
                <div className="border-2 border-grey-500 rounded-lg p-4 ">
                    <div className="flex justify-between items-center cursor-pointer" onClick={toggleBidangDropdown}>
                        <div className="flex items-center">
                            <FiBookOpen className="mr-2 text-green-500" />
                            <h3 className="font-semibold text-lg text-green-500">Bidang Studi</h3>
                        </div>
                        {isBidangDropdownVisible ? <FiChevronUp className="text-green-500" /> : <FiChevronDown className="text-green-500" />}
                    </div>
                    {isBidangDropdownVisible && (
                        <div className="pl-4 px-2 py-2 m-auto">
                            {['Pemasaran', 'Digital & Teknologi', 'Pengembangan Diri', 'Bisnis Manajemen'].map(studi => (
                                <div key={studi} className="flex items-center mt-2">
                                    <input
                                        type="checkbox"
                                        id={`bidang-${studi}`}
                                        value={studi}
                                        checked={selectedFields.bidangStudi.includes(studi)}
                                        onChange={() => handleFieldChange('bidangStudi', studi)}
                                        className="mr-2 w-4 h-4 border-2 border-green-500 bg-green-500 accent-green-500 checked:bg-black checked:border-black"
                                    />
                                    <label htmlFor={`bidang-${studi}`} className="text-sm">{studi}</label>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Harga Filter */}
                <div className="border-2 border-grey-500 rounded-lg p-4">
                    <div className="flex justify-between items-center cursor-pointer" onClick={toggleHargaDropdown}>
                        <div className="flex items-center">
                            <FiTag className="mr-2 text-green-500" />
                            <h3 className="font-semibold text-lg text-green-500">Harga</h3>
                        </div>
                        {isHargaDropdownVisible ? <FiChevronUp className="text-green-500" /> : <FiChevronDown className="text-green-500" />}
                    </div>
                    {isHargaDropdownVisible && (
                        <div className="pl-4">
                            {['Pemasaran', 'Digital & Teknologi', 'Pengembangan Diri', 'Bisnis Manajemen'].map(harga => (
                                <div key={harga} className="flex items-center mt-2">
                                    <input
                                        type="checkbox"
                                        id={`harga-${harga}`}
                                        value={harga}
                                        checked={selectedFields.harga.includes(harga)}
                                        onChange={() => handleFieldChange('harga', harga)}
                                        className="mr-2 w-4 h-4 border-2 border-green-500 bg-green-500 accent-green-500 checked:bg-black checked:border-black"
                                    />
                                    <label htmlFor={`harga-${harga}`} className="text-sm">{harga}</label>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Durasi Filter */}
                <div className="border-2 border-grey-500 rounded-lg p-4">
                    <div className="flex justify-between items-center cursor-pointer" onClick={toggleDurasiDropdown}>
                        <div className="flex items-center">
                            <FiClock className="mr-2 text-green-500" />
                            <h3 className="font-semibold text-lg text-green-500">Durasi</h3>
                        </div>
                        {isDurasiDropdownVisible ? <FiChevronUp className="text-green-500" /> : <FiChevronDown className="text-green-500" />}
                    </div>
                    {isDurasiDropdownVisible && (
                        <div className="pl-4">
                            {['Kurang dari 4 Jam', '4 - 8 Jam', 'Lebih dari 8 Jam'].map(durasi => (
                                <div key={durasi} className="flex items-center mt-2">
                                    <input
                                        type="radio"
                                        id={`durasi-${durasi}`}
                                        value={durasi}
                                        checked={selectedFields.durasi.includes(durasi)}
                                        onChange={() => handleFieldChange('durasi', durasi)}
                                        className="mr-2 w-4 h-4 border-2 border-green-500 rounded-full bg-white accent-green-500 checked:bg-black checked:border-black"
                                    />
                                    <label htmlFor={`durasi-${durasi}`} className="text-sm">{durasi}</label>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FilterBeranda;
