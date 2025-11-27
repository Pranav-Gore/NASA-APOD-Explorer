// src/components/Layout/Navbar.tsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);

  const isActive = (path: string) => location.pathname === path;
  const isGalleryActive = isActive('/gallery') || location.pathname.startsWith('/apod/');

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm mb-4">
      <div className="container">
        <Link to="/" className="navbar-brand text-primary fw-bold">
          NASA APOD Explorer
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item me-2">
              <Link
                to="/"
                className={`nav-link d-flex align-items-center ${isActive('/') ? 'active fw-semibold' : 'text-muted'}`}
                onClick={() => setExpanded(false)}
              >
                <i className="bi bi-house-door me-1"></i>
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/gallery"
                className={`nav-link d-flex align-items-center ${isGalleryActive ? 'active fw-semibold' : 'text-muted'}`}
                onClick={() => setExpanded(false)}
              >
                <i className="bi bi-grid me-1"></i>
                Gallery
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
