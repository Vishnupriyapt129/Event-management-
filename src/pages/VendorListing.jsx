import React from 'react';
import { VendorCard } from '../components/Cards';
import { Camera, Utensils, Flower2, Music, UserCheck, Car, Search, Filter } from 'lucide-react';

const VendorListing = ({ onNavigate, images }) => {
  const categories = [
    { name: 'Photography', icon: <Camera size={18} /> },
    { name: 'Decoration', icon: <Flower2 size={18} /> },
    { name: 'Catering', icon: <Utensils size={18} /> },
    { name: 'Makeup', icon: <UserCheck size={18} /> },
    { name: 'DJ', icon: <Music size={18} /> },
    { name: 'Wedding Cars', icon: <Car size={18} /> },
  ];

  const vendors = [
    { name: 'Click Moments', category: 'Photography', rating: 4.9, price: '25,000', image: images.venue_royal_convention },
    { name: 'Dream Decorators', category: 'Decoration', rating: 4.8, price: '40,000', image: images.vivaha_hero_wedding },
    { name: 'Royal Catering', category: 'Catering', rating: 4.7, price: '60,000', image: images.venue_grand_palace },
    { name: 'Makeup Studio', category: 'Makeup', rating: 4.9, price: '15,000', image: images.wedding_illustration_login },
    { name: 'DJ Beats', category: 'DJ', rating: 4.6, price: '12,000', image: images.venue_lakeview_resort },
    { name: 'Wedding Cars', category: 'Transport', rating: 4.5, price: '8,000', image: images.venue_royal_convention },
  ];

  return (
    <div className="pt-32 pb-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-playfair font-bold text-darkbrown mb-4">Trusted Vendors</h1>
          <p className="text-darkbrown/60">The best professionals to bring your vision to life.</p>
        </div>

        {/* Categories Scroller */}
        <div className="flex space-x-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
          <button className="flex-shrink-0 px-8 py-3 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20">All Categories</button>
          {categories.map((cat, i) => (
            <button key={i} className="flex-shrink-0 flex items-center space-x-2 px-6 py-3 bg-white border border-cream rounded-full text-darkbrown font-semibold hover:border-primary transition-all">
              {cat.icon}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {vendors.map((vendor, i) => (
            <VendorCard key={i} {...vendor} onDetails={() => {}} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default VendorListing;
