import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import VenueListing from './pages/VenueListing';
import VenueDetails from './pages/VenueDetails';
import Packages from './pages/Packages';
import { Payment, Confirmation } from './pages/BookingFlow';
import VendorListing from './pages/VendorListing';
import AdminDashboard from './pages/AdminDashboard';

// Image Fallbacks
const IMAGES = {
  vivaha_hero_wedding: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000',
  venue_grand_palace: 'https://images.unsplash.com/photo-1544161515-4af6ce1dbbe3?auto=format&fit=crop&q=80&w=1200',
  venue_royal_convention: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200',
  venue_lakeview_resort: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
  wedding_illustration_login: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200',
};

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <Landing onNavigate={setCurrentPage} images={IMAGES} />;
      case 'login':
        return <Login onNavigate={setCurrentPage} images={IMAGES} />;
      case 'dashboard':
        return <UserDashboard onNavigate={setCurrentPage} images={IMAGES} currentPage={currentPage} />;
      case 'venues':
        return <VenueListing onNavigate={setCurrentPage} images={IMAGES} />;
      case 'venueDetails':
        return <VenueDetails onNavigate={setCurrentPage} images={IMAGES} />;
      case 'packages':
        return <Packages onNavigate={setCurrentPage} />;
      case 'payment':
        return <Payment onNavigate={setCurrentPage} />;
      case 'confirmation':
        return <Confirmation onNavigate={setCurrentPage} />;
      case 'vendors':
        return <VendorListing onNavigate={setCurrentPage} images={IMAGES} />;
      case 'adminDashboard':
        return <AdminDashboard onNavigate={setCurrentPage} currentPage={currentPage} />;
      default:
        return <Landing onNavigate={setCurrentPage} images={IMAGES} />;
    }
  };

  const showNavbar = !['login', 'dashboard', 'adminDashboard'].includes(currentPage);
  const showFooter = !['login', 'dashboard', 'adminDashboard', 'payment', 'confirmation'].includes(currentPage);

  return (
    <div className="min-h-screen">
      {showNavbar && <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />}
      <main>
        {renderPage()}
      </main>
      {showFooter && <Footer />}
    </div>
  );
}

export default App;
