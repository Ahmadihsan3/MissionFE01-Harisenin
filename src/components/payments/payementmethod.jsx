import React, { useState } from 'react';

const PaymentMethods = () => {
  const [selectedMethod, setSelectedMethod] = useState('BCA');
  const [openSections, setOpenSections] = useState({
    bank: true,
    wallet: false,
    card: false
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const PaymentRowItem = ({ id, name, icon }) => (
    <div
      onClick={() => setSelectedMethod(id)}
      className={`flex items-center justify-between p-4 mb-3 border rounded-lg cursor-pointer transition-all ${
        selectedMethod === id 
          ? 'border-orange-500 bg-orange-50' 
          : 'border-gray-200 bg-white hover:border-gray-300'
      }`}
    >
      <div className="flex items-center space-x-4">
        <img src={icon} alt={name} className="w-10 h-6 object-contain pointer-events-none" />
        <span className="text-gray-700 font-medium">{name}</span>
      </div>
      
      {selectedMethod === id && (
        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full mx-auto p-6 bg-white border border-gray-300 rounded-xl shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Metode Pembayaran</h2>

      <div className="mb-4">
        <div 
          onClick={() => toggleSection('bank')} 
          className="flex justify-between items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
        >
          <span className="font-bold text-gray-800">Transfer Bank</span>
          <svg className={`w-5 h-5 text-gray-400 transition-transform ${openSections.bank ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        {openSections.bank && (
          <div className="mt-4">
            <PaymentRowItem id="BCA" name="Bank BCA" icon="/assets/bca.png" />
            <PaymentRowItem id="BNI" name="Bank BNI" icon="/assets/bni.png" />
            <PaymentRowItem id="BRI" name="Bank BRI" icon="/assets/bri.png" />
            <PaymentRowItem id="Mandiri" name="Bank Mandiri" icon="/assets/mandiri.png" />
          </div>
        )}
      </div>

      <div className="mb-4">
        <div 
          onClick={() => toggleSection('wallet')} 
          className="flex justify-between items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
        >
          <span className="font-bold text-gray-800">E-Wallet</span>
          <svg className={`w-5 h-5 text-gray-400 transition-transform ${openSections.wallet ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        {openSections.wallet && (
          <div className="mt-4">
            <PaymentRowItem id="Dana" name="Dana" icon="/assets/dana.png" />
            <PaymentRowItem id="OVO" name="OVO" icon="/assets/ovo.png" />
            <PaymentRowItem id="LinkAja" name="LinkAja" icon="/assets/linkaja.png" />
            <PaymentRowItem id="ShopeePay" name="ShopeePay" icon="/assets/shopee.png" />
          </div>
        )}
      </div>
      
      <div className="mb-4">
        <div 
          onClick={() => toggleSection('card')} 
          className="flex justify-between items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
        >
          <span className="font-bold text-gray-800">Kartu Kredit/Debit</span>
          <svg className={`w-5 h-5 text-gray-400 transition-transform ${openSections.card ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
              
        {openSections.card && (
          <div className="mt-4">
            <div
              onClick={() => setSelectedMethod('CreditCard')}
              className={`flex items-center justify-between p-4 mb-3 border rounded-lg cursor-pointer transition-all ${
                selectedMethod === 'CreditCard' 
                  ? 'border-orange-500 bg-orange-50' 
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-4">
                <img src="/assets/mastercard.png" className="h-6 w-auto object-contain" alt="mastercard" />
                <img src="/assets/kartuvisa.png" className="h-6 w-auto object-contain" alt="visa" />
                <img src="/assets/kartujnb.png" className="h-6 w-auto object-contain" alt="jcb" />
              </div>

              {selectedMethod === 'CreditCard' && (
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentMethods;