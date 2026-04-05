import React from 'react';

const RatingProduct = () => {

    return (
        <div className="py-10 border rounded-lg bg-white mb-10 mt-10 gap-8 px-10">
            <div className="container mx-auto border-lx bg-white border-2 py-10 px-8 rounded-xl border-gray-200 max-w-screen-xl"> {/* Lebar lebih besar dan responsif */}
                <h2 className="text-3xl font-bold mb-6 text-gray-900">Rating dan Review</h2>
                <div className="flex flex-col sm:flex-row gap-8">
                    <div className="flex-1 bg-white p-6 rounded-xl border border-gray-300">
                        <div className='flex py-2'>
                            <div>
                                <img src="/assets/avatar-grid1.png" alt="Tutor 1" className="h-16 w-16 object-cover rounded-full mr-4" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800">Gregorius Edrik Lawanto</h3>
                                <p className="text-gray-600">Alumni Batch 2</p>
                            </div>
                        </div>
                        <p className="text-gray-600 mt-4">Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.</p>
                        <div className='flex flex-row items-center mt-4'>
                            <img src="/assets/rating.png" alt="Rating Star" className="h-6 w-auto" />
                            <p className='ml-2'>3.5</p>
                        </div>
                    </div>
                    <div className="flex-1 bg-white p-6 rounded-xl border border-gray-300">
                        <div className='flex py-2'>
                            <div>
                                <img src="/assets/avatar-grid1.png" alt="Tutor 1" className="h-16 w-16 object-cover rounded-full mr-4" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800">Gregorius Edrik Lawanto</h3>
                                <p className="text-gray-600">Alumni Batch 2</p>
                            </div>
                        </div>
                        <p className="text-gray-600 mt-4">Berkarier di bidang HR selama lebih dari 3 tahun. Saat ini bekerja sebagai Senior Talent Acquisition Specialist di Wings Group Indonesia (Sayap Mas Utama) selama hampir 1 tahun.</p>
                        <div className='flex flex-row items-center mt-4'>
                            <img src="/assets/rating.png" alt="Rating Star" className="h-6 w-auto" />
                            <p className='ml-2'>3.5</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RatingProduct;
