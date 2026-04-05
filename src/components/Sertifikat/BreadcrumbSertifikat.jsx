// components/sertifikat/BreadcrumbSertifikat.jsx
import React from 'react';

const BreadcrumbSertifikat = () => {
  const paths = [
    { name: 'Beranda', active: false },
    { name: 'Desain', active: false },
    { name: 'Gapai Kari...', active: false },
    { name: 'Sertifikat', active: true },
  ];

  return (
    <nav className="flex items-center gap-2 text-sm">
      {paths.map((path, index) => (
        <React.Fragment key={index}>
          <span 
            className={`font-semibold transition-colors cursor-pointer ${
              path.active 
                ? 'text-[#FFB01F]' 
                : 'text-gray-500 hover:text-[#FFB01F]'
            }`}
          >
            {path.name}
          </span>
          {index < paths.length - 1 && (
            <span className="text-gray-300">/</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default BreadcrumbSertifikat;