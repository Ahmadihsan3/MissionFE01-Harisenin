import React, { useState } from 'react';
import { FaArrowDown, FaPlay, FaRegClock } from 'react-icons/fa';

const IsiProduct = () => {
    const [open, setOpen] = useState(null);

    const toggleAccordion = (index) => {
        setOpen(open === index ? null : index); // Toggle open/close berdasarkan index
    };

    const courseList = [
        {
            title: "Introduction to Course 1: Foundations of User Experience Design",
            subCourses: [
                { title: "The basics of user experience design", duration: "12 Minutes" },
                { title: "Jobs in the field of user experience", duration: "12 Minutes" },
                { title: "The product development life cycle", duration: "12 Minutes" }
            ]
        },
        {
            title: "Universal design, inclusive design, and equity-focused design",
            subCourses: []
        },
        {
            title: "Introduction to design sprints",
            subCourses: []
        },
        {
            title: "Introduction to UX research",
            subCourses: []
        }
    ];

    return (
        <div className="py-6 border bg-white rounded-lg">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 max-w-screen-xl"> {/* Lebar lebih besar dan responsif */}
                <h2 className="text-3xl font-bold mb-6 text-gray-900">Kamu akan Mempelajari</h2>

                {/* Bagian Utama dengan warna hijau dan panah ke bawah */}
                {courseList.map((item, index) => (
                    <div key={index} className="mb-4">
                        {/* Kursus utama yang bisa diklik */}
                        <div
                            onClick={() => toggleAccordion(index)}
                            className="cursor-pointer flex items-center justify-between p-4 text-green-500 bg-white mb-2"
                        >
                            <h3 className="text-xl font-semibold">{item.title}</h3>
                            <FaArrowDown className={`text-green-500 ${open === index ? 'transform rotate-180' : ''}`} />
                        </div>

                        {/* Sub-kursus toggle */}
                        {open === index && item.subCourses.length > 0 && (
                            <div>
                                {item.subCourses.map((subItem, subIndex) => (
                                    <div key={subIndex} className="flex items-center justify-between p-4 bg-white border rounded-xl mb-4">
                                        {/* Menambahkan judul sub-kursus, logo video, tulisan video, logo jam, dan durasi */}
                                        <div className="flex-1 flex items-center">
                                            <p className="text-gray-700">{subItem.title}</p>
                                        </div>
                                        <div className="flex items-center">
                                            <FaPlay className="text-gray-600 mr-2" />
                                            <span className="text-gray-700 mr-6">Video</span>
                                        </div>
                                        <div className="flex items-center">
                                            <FaRegClock className="text-gray-600 mr-2" />
                                            <span className="text-gray-500">{subItem.duration}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default IsiProduct;
