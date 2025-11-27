// src/components/Gallery.tsx
import React, { useState, useEffect } from 'react';
import { fetchRecentApods } from '../api/apodApi';
import type { Apod } from '../types/Apod';
import { Link } from 'react-router-dom';

interface GalleryProps {
  count?: number;
  onApodClick?: (apod: Apod) => void;
  className?: string;
}

const Gallery: React.FC<GalleryProps> = ({ 
  count = 10, 
  onApodClick,
  className = '' 
}) => {
  const [apods, setApods] = useState<Apod[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadApods = async () => {
      try {
        setLoading(true);
        const data = await fetchRecentApods(count);
        setApods(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching recent APODs:', err);
        setError('Failed to load APOD gallery. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadApods();
  }, [count]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-red-700">
              {error}
              <button 
                onClick={() => window.location.reload()}
                className="ml-2 font-medium text-red-600 hover:text-red-500 focus:outline-none"
              >
                Try again
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (apods.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No APODs found</h3>
        <p className="mt-1 text-sm text-gray-500">
          There are no Astronomy Pictures of the Day to display.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}>
      {apods.map((apod) => (
        <div 
          key={apod.date} 
          className="group bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full"
          onClick={() => onApodClick && onApodClick(apod)}
        >
          <div className="relative aspect-square bg-gray-100 overflow-hidden">
            {apod.media_type === 'image' ? (
              <img
                src={apod.url}
                alt={apod.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-900">
                <div className="text-center p-6">
                  <svg 
                    className="w-12 h-12 mx-auto text-gray-400 group-hover:text-white transition-colors duration-200" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5} 
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" 
                    />
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5} 
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                    />
                  </svg>
                  <span className="mt-3 block text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-200">
                    Watch Video
                  </span>
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-sm text-white font-medium">
                View Details
              </span>
            </div>
          </div>
          <div className="p-4 flex-1 flex flex-col">
            <h3 className="text-base font-medium text-gray-900 line-clamp-2 mb-1">{apod.title}</h3>
            <p className="text-sm text-gray-500 mt-auto">
              {new Date(apod.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
              {apod.copyright && (
                <span className="block text-xs text-gray-400 mt-1">
                  {apod.copyright}
                </span>
              )}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gallery;
