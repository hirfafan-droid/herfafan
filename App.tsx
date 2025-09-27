
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { VideoPlayer } from './components/VideoPlayer';
import { Loader } from './components/Loader';
import { generateVideoFromImage } from './services/geminiService';
import { LOADING_MESSAGES } from './constants';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const loadingIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isLoading) {
      setLoadingMessage(LOADING_MESSAGES[0]);
      loadingIntervalRef.current = window.setInterval(() => {
        setLoadingMessage(prevMessage => {
          const currentIndex = LOADING_MESSAGES.indexOf(prevMessage);
          const nextIndex = (currentIndex + 1) % LOADING_MESSAGES.length;
          return LOADING_MESSAGES[nextIndex];
        });
      }, 4000);
    } else {
      if (loadingIntervalRef.current) {
        clearInterval(loadingIntervalRef.current);
        loadingIntervalRef.current = null;
      }
    }

    return () => {
      if (loadingIntervalRef.current) {
        clearInterval(loadingIntervalRef.current);
      }
    };
  }, [isLoading]);

  const handleImageSelect = useCallback((file: File) => {
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      setImageFile(file);
      setError(null);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageBase64(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setError('Please select a valid image file (JPEG or PNG).');
      setImageFile(null);
      setImageBase64(null);
    }
  }, []);

  const handleGenerateVideo = useCallback(async () => {
    if (!imageBase64) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedVideoUrl(null);

    try {
      const videoUrl = await generateVideoFromImage(imageBase64);
      setGeneratedVideoUrl(videoUrl);
    } catch (err) {
      console.error(err);
      setError('Failed to generate video. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [imageBase64]);

  const handleReset = useCallback(() => {
    setImageFile(null);
    setImageBase64(null);
    setGeneratedVideoUrl(null);
    setIsLoading(false);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl mx-auto">
        <Header />
        <main className="mt-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-purple-500/10 p-6 sm:p-8 border border-gray-700">
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative mb-6" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {isLoading ? (
            <Loader message={loadingMessage} />
          ) : generatedVideoUrl ? (
            <VideoPlayer videoUrl={generatedVideoUrl} onReset={handleReset} />
          ) : (
            <>
              <ImageUploader 
                onImageSelect={handleImageSelect} 
                imagePreviewUrl={imageBase64} 
                disabled={isLoading}
              />
              {imageBase64 && (
                <div className="mt-6 text-center">
                  <button
                    onClick={handleGenerateVideo}
                    disabled={isLoading}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-900 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold rounded-lg shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/50"
                  >
                    Generate Video
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
