// src/pages/DashboardPage.tsx
import React from 'react';
import TodayApod from '../components/TodayApod';
import DateApod from '../components/DateApod';

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Astronomy Picture of the Day
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-base text-gray-600 sm:text-lg md:mt-4 md:text-xl">
            Discover the cosmos! Each day a different image or photograph of our fascinating universe is featured, along with a brief explanation written by a professional astronomer.
          </p>
        </div>

        <div className="space-y-12">
          <div className="max-w-4xl mx-auto">
            <TodayApod />
          </div>
          
          <div className="max-w-4xl mx-auto">
            <DateApod />
          </div>
        </div>
        
        <div className="text-center text-sm text-gray-500">
          <p>Brought to you by NASA's APOD API</p>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500">
            Want to explore more? Check out the{' '}
            <a 
              href="/gallery" 
              className="text-indigo-600 hover:text-indigo-800 font-medium"
            >
              APOD Gallery
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;