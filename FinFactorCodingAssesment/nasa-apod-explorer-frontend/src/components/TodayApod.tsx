// src/components/TodayApod.tsx
import React, { useState, useEffect } from 'react';
import { fetchTodayApod } from '../api/apodApi';
import type { ApodData } from '../types/Apod';
import { Link } from 'react-router-dom';
import './TodayApod.css';

const TodayApod: React.FC = () => {
  const [apod, setApod] = useState<ApodData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<boolean>(false);

  useEffect(() => {
    const getTodayApod = async () => {
      try {
        setLoading(true);
        const data = await fetchTodayApod();
        setApod(data);
        setError(null);
      } catch (err) {
        setError('Failed to load today\'s APOD. Please try again later.');
        console.error('Error fetching APOD:', err);
      } finally {
        setLoading(false);
      }
    };

    getTodayApod();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <span className="ms-3 text-muted">Loading today's APOD...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger d-flex align-items-center" role="alert">
        <i className="bi bi-exclamation-triangle-fill me-2"></i>
        <div>{error}</div>
      </div>
    );
  }

  if (!apod) {
    return (
      <div className="alert alert-warning" role="alert">
        No APOD data available for today.
      </div>
    );
  }

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  return (
    <div className="today-apod mb-4">
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h1 className="h4 mb-0">Astronomy Picture of the Day</h1>
          <span className="badge bg-primary">Today</span>
        </div>
        
        <div className="card-body">
          <div className="row">
            <div className="col-md-6 mb-3 mb-md-0">
              {apod.media_type === 'image' ? (
                <img 
                  src={apod.url} 
                  alt={apod.title} 
                  className="img-fluid rounded"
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
            </div>
            <div className="col-md-6">
              <h2 className="h5">{apod.title}</h2>
              <p className="text-muted small mb-3">
                {apod.date} • {apod.copyright || 'Public Domain'}
              </p>
              
              <div className={`apod-explanation ${expanded ? 'expanded' : ''}`}>
                <p>{apod.explanation}</p>
              </div>
              
              <button 
                onClick={toggleExpand} 
                className="btn btn-sm btn-outline-secondary mt-2"
              >
                {expanded ? 'Show Less' : 'Read More'}
              </button>
              
              <div className="mt-3 d-flex justify-content-between align-items-center">
                <Link 
                  to={`/apod/${apod.date}`} 
                  className="btn btn-outline-primary btn-sm"
                >
                  <i className="bi bi-arrow-right-circle me-1"></i> View Details
                </Link>
                {apod.hdurl && (
                  <a 
                    href={apod.hdurl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-outline-secondary btn-sm"
                  >
                    <i className="bi bi-download me-1"></i> HD Version
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodayApod;