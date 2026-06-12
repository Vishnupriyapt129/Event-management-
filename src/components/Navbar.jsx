import React from 'react';
import { Search, Bell, User, Heart, Menu } from 'lucide-react';

const Navbar = ({ onNavigate, currentPage }) => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('landing')}>
            <span className="text-3xl font-playfair font-bold text-primary tracking-widest">VIVAHA</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-darkbrown">
            <button onClick={() => onNavigate('landing')} className={`hover:text-primary transition-colors ${currentPage === 'landing' ? 'text-primary' : ''}`}>Home</button>
            <button onClick={() => onNavigate('venues')} className={`hover:text-primary transition-colors ${currentPage === 'venues' ? 'text-primary' : ''}`}>Venues</button>
            <button onClick={() => onNavigate('vendors')} className={`hover:text-primary transition-colors ${currentPage === 'vendors' ? 'text-primary' : ''}`}>Vendors</button>
            <button onClick={() => onNavigate('packages')} className={`hover:text-primary transition-colors ${currentPage === 'packages' ? 'text-primary' : ''}`}>Packages</button>
            <button className="hover:text-primary transition-colors">About</button>
            <button className="hover:text-primary transition-colors">Contact</button>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={() => onNavigate('login')} className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">Login</button>
            <button onClick={() => onNavigate('login')} className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">Sign Up</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
