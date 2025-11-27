import React from 'react';
import type { Apod } from '../types/Apod';
import './ApodCard.css';

interface ApodCardProps {
  apod: Apod;
}

const ApodCard: React.FC<ApodCardProps> = ({ apod }) => {
  return (
    <div className="card mb-4">
      {apod.media_type === 'image' ? (
        <img 
          src={apod.url} 
          alt={apod.title} 
          className="card-img-top apod-image"
        />
      ) : (
        <div className="ratio ratio-16x9">
          <iframe
            src={apod.url}
            title={apod.title}
            allowFullScreen
            className="embed-responsive-item"
          />
        </div>
      )}
      
      <div className="card-body">
        <h2 className="card-title h4">
          {apod.title}
        </h2>
        <p className="card-subtitle text-muted mb-2">
          {apod.date} • {apod.copyright || 'Public Domain'}
        </p>
        <p className="card-text">
          {apod.explanation}
        </p>
      </div>
    </div>
  );
};

export default ApodCard;
