
import React from 'react';

interface LoaderProps {
  message: string;
}

export const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8">
        <div className="relative w-24 h-24">
            <div className="absolute inset-0 border-4 border-t-purple-500 border-gray-700 rounded-full animate-spin"></div>
            <div className="absolute inset-2 border-4 border-t-pink-500 border-gray-700 rounded-full animate-spin" style={{animationDelay: '-0.2s'}}></div>
        </div>
        <h3 className="mt-8 text-xl font-semibold text-gray-200">Generating Your Masterpiece...</h3>
        <p className="mt-2 text-center text-gray-400 min-h-[40px]">{message}</p>
    </div>
  );
};
