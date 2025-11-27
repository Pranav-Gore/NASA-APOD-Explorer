// src/components/DateApod.tsx
import React, { useState } from 'react';
import { fetchApodByDate } from '../api/apodApi';
import type { Apod } from '../types/Apod';
import ApodCard from './ApodCard';

interface DateApodProps {
  onApodFetched?: (apod: Apod) => void;
}

const DateApod: React.FC<DateApodProps> = ({ onApodFetched }) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [apod, setApod] = useState<Apod | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const today = new Date();
  const minDate = new Date();
  minDate.setDate(today.getDate() - 30); // 30 days ago

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value;
    if (date > today.toISOString().split('T')[0]) {
      setError('Please select a date on or before today');
      return;
    }
    setSelectedDate(date);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate) {
      setError('Please select a date');
      return;
    }
    
    if (selectedDate > today.toISOString().split('T')[0]) {
      setError('Cannot select a future date');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchApodByDate(selectedDate);
      setApod(data);
      if (onApodFetched) {
        onApodFetched(data);
      }
    } catch (err) {
      console.error('Error fetching APOD by date:', err);
      setError('Failed to fetch APOD for the selected date. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row g-3 align-items-center">
                  <div className="col-md-5">
                    <label htmlFor="apod-date" className="form-label fw-medium mb-2">
                      Select a date (last 30 days):
                    </label>
                    <input
                      type="date"
                      id="apod-date"
                      className="form-control"
                      value={selectedDate}
                      onChange={handleDateChange}
                      min={minDate.toISOString().split('T')[0]}
                      max={today.toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  <div className="col-md-4 d-flex align-items-end">
                    <button 
                      type="submit" 
                      className="btn btn-primary w-100" 
                      disabled={!selectedDate || loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Loading...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-stars me-2"></i>
                          View APOD
                        </>
                      )}
                    </button>
                  </div>
                </div>
                {error && (
                  <div className="alert alert-danger mt-3 mb-0" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </div>
                )}
              </form>
            </div>
          </div>

          {apod && (
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h2 className="h4 mb-0 text-primary">{apod.title}</h2>
                  <span className="badge bg-secondary">
                    {new Date(apod.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <ApodCard apod={apod} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DateApod;