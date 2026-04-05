import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const HeaderBeranda = ({ stepper }) => {
    const navigate = useNavigate();
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);

    // Fungsi toggle yang mencegah event 'bubbling' ke elemen induk
    const toggleDropdown = (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation(); // MENCEGAH REDIRECT KE HALAMAN LAIN
        }
        setIsDropdownVisible(!isDropdownVisible);
    };

    const handleLogout = () => {
        // Logika logout kamu di sini (hapus token/session)
        alert("Berhasil Logout");
        navigate('/login');
    };

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto max-w-[1200px] px-4 md:px-6 lg:px-10 py-4 flex justify-between items-center">
                
                {/* Logo - Dibungkus Link agar bisa diklik balik ke beranda dengan benar */}
                <Link to="/" className="flex items-center">
                    <img src="/assets/logo.png" alt="Logo" className="h-8 md:h-10" />
                </Link>

                {/* LOGIKA KONDISIONAL */}
                {stepper ? (
                    /* JIKA ADA STEPPER: Munculkan Stepper saja */
                    <div className="hidden md:flex flex-grow justify-end">
                        {stepper}
                    </div>
                ) : (
                    /* JIKA TIDAK ADA STEPPER: Munculkan Kategori & Avatar */
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/kategori" className="text-gray-700 hover:text-orange-500 font-semibold transition-colors">
                            Kategori
                        </Link>
                        
                        {/* Avatar Container */}
                        <div className="relative">
                            <button 
                                onClick={toggleDropdown}
                                className="focus:outline-none block"
                            >
                                <img 
                                    src="/assets/Avatar.png" 
                                    alt="avatar" 
                                    className="h-11 w-11 rounded-[10px] cursor-pointer object-cover border border-gray-100 hover:ring-2 hover:ring-orange-400 transition-all" 
                                />
                            </button>

                            {/* Dropdown Menu */}
                            {isDropdownVisible && (
                                <>
                                    {/* Overlay transparan agar bisa menutup dropdown saat klik di luar */}
                                    <div 
                                        className="fixed inset-0 z-10" 
                                        onClick={() => setIsDropdownVisible(false)}
                                    ></div>
                                    
                                    <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-20 py-2 overflow-hidden">
                                        <div className="px-4 py-2 border-b border-gray-50 mb-1">
                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Menu Admin</p>
                                        </div>
                                        
                                        <Link 
                                            to="/profil" 
                                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                                        >
                                            Profil Saya
                                        </Link>
                                        
                                        <Link 
                                            to="/kelas" 
                                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                                        >
                                            Kelas Saya
                                        </Link>
                                        
                                        <button 
                                            onClick={handleLogout}
                                            className="w-full text-left block px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-50 mt-1 font-semibold"
                                        >
                                            Keluar (Logout)
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                )}

                {/* Hamburger Menu (Mobile) */}
                <div className="md:hidden flex items-center">
                    <button className="text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}

export default HeaderBeranda;