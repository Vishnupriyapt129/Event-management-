import React from 'react';
import { VenueCard } from '../components/Cards';
import { Search, Filter, MapPin, Users, IndianRupee } from 'lucide-react';

const VenueListing = ({ onNavigate, images }) => {
  const venues = [
    { id: 1, name: 'Grand Palace', location: 'Udaipur, Rajasthan', capacity: 1000, price: '2,00,000', rating: 4.9, image: images.venue_grand_palace },
    { id: 2, name: 'Royal Convention Center', location: 'Jaipur, Rajasthan', capacity: 800, price: '1,50,000', rating: 4.8, image: images.venue_royal_convention },
    { id: 3, name: 'Lakeview Resort', location: 'Kerala', capacity: 500, price: '1,20,000', rating: 4.7, image: images.venue_lakeview_resort },
    { id: 4, name: 'Heritage Haveli', location: 'Jodhpur, Rajasthan', capacity: 300, price: '95,000', rating: 4.6, image: images.venue_grand_palace },
    { id: 5, name: 'Seaside Pavilion', location: 'Goa', capacity: 600, price: '1,75,000', rating: 4.8, image: images.venue_lakeview_resort },
    { id: 6, name: 'Emerald Banquets', location: 'Mumbai', capacity: 1200, price: '2,50,000', rating: 4.5, image: images.venue_royal_convention },
  ];

  return (
    <div className="pt-32 pb-24 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-6 md:space-y-0">
          <div>
            <h1 className="text-4xl font-playfair font-bold text-darkbrown mb-2">Explore Venues</h1>
            <p className="text-darkbrown/60">Find the perfect space for your celebration.</p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-darkbrown/40" size={18} />
              <input type="text" placeholder="Search venues..." className="pl-12 pr-4 py-3 bg-white border border-cream rounded-xl focus:outline-none focus:border-primary shadow-sm min-w-[300px]" />
            </div>
            <button className="flex items-center space-x-2 px-6 py-3 bg-white border border-cream rounded-xl text-darkbrown font-bold hover:bg-cream/20 transition-all shadow-sm">
              <Filter size={18} />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Filters Strip */}
        <div className="flex flex-wrap gap-6 mb-12 p-6 bg-white rounded-2xl shadow-premium border border-cream">
          <div className="flex items-center space-x-3 pr-6 border-r border-cream last:border-0">
            <MapPin size={20} className="text-primary" />
            <select className="bg-transparent font-semibold text-darkbrown focus:outline-none">
              <option>Location (All)</option>
              <option>Udaipur</option>
              <option>Jaipur</option>
              <option>Goa</option>
            </select>
          </div>
          <div className="flex items-center space-x-3 pr-6 border-r border-cream last:border-0">
            <Users size={20} className="text-primary" />
            <select className="bg-transparent font-semibold text-darkbrown focus:outline-none">
              <option>Capacity (All)</option>
              <option>0-500</option>
              <option>500-1000</option>
              <option>1000+</option>
            </select>
          </div>
          <div className="flex items-center space-x-3 pr-6 border-r border-cream last:border-0">
            <IndianRupee size={20} className="text-primary" />
            <select className="bg-transparent font-semibold text-darkbrown focus:outline-none">
              <option>Budget (All)</option>
              <option>Under 1L</option>
              <option>1L-2L</option>
              <option>2L+</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {venues.map(venue => (
            <VenueCard key={venue.id} {...venue} onDetails={() => onNavigate('venueDetails')} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default VenueListing;
