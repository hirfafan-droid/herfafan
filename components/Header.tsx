
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        Image to Orbiting Video AI
      </h1>
      <p className="mt-3 max-w-md mx-auto text-lg text-gray-400 sm:text-xl md:mt-5 md:max-w-2xl">
        Transform your static images into dynamic, realistic videos with a captivating orbiting camera effect.
      </p>
    </header>
  );
};
