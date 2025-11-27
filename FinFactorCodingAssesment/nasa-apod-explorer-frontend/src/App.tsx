// src/App.tsx
import { Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import GalleryPage from './pages/GalleryPage';
import ApodDetail from './components/ApodDetail';
import Navbar from './components/Layout/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1 py-4">
        <div className="container">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/apod/:date" element={<ApodDetail />} />
          </Routes>
        </div>
      </main>
      <footer className="bg-light py-3 mt-auto">
        <div className="container text-center">
          <p className="mb-0 text-muted">
            NASA APOD Explorer &copy; {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;