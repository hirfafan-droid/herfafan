
import React from 'react';

interface VideoPlayerProps {
  videoUrl: string;
  onReset: () => void;
}

const DownloadIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const RestartIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h5M20 20v-5h-5M4 4l16 16" />
    </svg>
);


export const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl, onReset }) => {
  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-blue-400 mb-4">
        Your Video is Ready!
      </h2>
      <div className="w-full aspect-video rounded-lg overflow-hidden shadow-2xl border border-gray-700 bg-black">
        <video src={videoUrl} controls autoPlay loop className="w-full h-full object-contain" />
      </div>
      <div className="mt-6 flex flex-col sm:flex-row gap-4">
         <a
          href={videoUrl}
          download="generated-video.mp4"
          className="inline-flex items-center justify-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-500/50"
        >
          <DownloadIcon className="w-5 h-5 mr-2" />
          Download Video
        </a>
        <button
          onClick={onReset}
          className="inline-flex items-center justify-center px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-500/50"
        >
          <RestartIcon className="w-5 h-5 mr-2"/>
          Create New
        </button>
      </div>
    </div>
  );
};
