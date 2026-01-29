
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Portrait Pro AI
            <span className="text-teal-500">.</span>
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
