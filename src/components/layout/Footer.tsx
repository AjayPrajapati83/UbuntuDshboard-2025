import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 py-6 border-t border-white/20 bg-gradient-to-r from-slate-50/80 via-orange-50/80 to-purple-50/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left side - empty for balance */}
          <div className="w-8 h-8"></div>
          
          {/* Center - Main footer text */}
          <div className="text-center">
            <p className="text-gray-700 text-sm font-medium">
              Ubuntu@2025 Dashboard Developed By{' '}
              <a 
                href="https://www.linkedin.com/in/ajayprajapatii/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-semibold bg-gradient-to-r from-ubuntu-600 to-cosmic-600 bg-clip-text text-transparent hover:from-ubuntu-700 hover:to-cosmic-700 transition-all duration-300 hover:scale-105 inline-block cursor-pointer"
              >
                Ajay Prajapati
              </a>
            </p>
          </div>
          
          {/* Right side - Instagram logo */}
          <div className="flex items-center">
            <a 
              href="https://www.instagram.com/ubuntu.pvc/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300 hover:shadow-lg rounded-lg p-1"
            >
              <img 
                src="/Instagram.png" 
                alt="Ubuntu Instagram" 
                className="w-8 h-8 object-contain hover:opacity-80 transition-opacity duration-300"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
