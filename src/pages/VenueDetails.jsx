import React from 'react';
import { MapPin, Users, Star, Check, Wifi, Car, Utensils, Home, Tv, ShieldCheck } from 'lucide-react';

const VenueDetails = ({ onNavigate, images }) => {
  const amenities = [
    { name: 'Parking', icon: <Car size={20} /> },
    { name: 'AC Hall', icon: <Home size={20} /> },
    { name: 'Wifi', icon: <Wifi size={20} /> },
    { name: 'Catering', icon: <Utensils size={20} /> },
    { name: 'Bridal Room', icon: <Home size={20} /> },
    { name: 'Generator', icon: <ShieldCheck size={20} /> },
  ];

  return (
    <div className="pt-24 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 h-[500px]">
          <div className="md:col-span-2 h-full rounded-2xl overflow-hidden shadow-lg">
            <img src={images.venue_grand_palace} alt="Main" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="md:col-span-1 grid grid-rows-2 gap-4 h-full">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img src={images.venue_royal_convention} alt="Grid 1" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img src={images.venue_lakeview_resort} alt="Grid 2" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="md:col-span-1 h-full rounded-2xl overflow-hidden shadow-lg relative">
            <img src={images.vivaha_hero_wedding} alt="Grid 3" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer">
              <span className="text-white font-bold text-lg">+15 Photos</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Side */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-5xl font-playfair font-bold text-darkbrown mb-4">Grand Palace, Udaipur</h1>
                <div className="flex items-center text-darkbrown/60 space-x-6">
                  <span className="flex items-center"><MapPin className="mr-2 text-primary" size={18} /> Lake Pichola, Udaipur</span>
                  <span className="flex items-center"><Star className="mr-2 text-secondary" fill="currentColor" size={18} /> 4.9 (124 Reviews)</span>
                </div>
              </div>
            </div>

            <div className="prose prose-lg text-darkbrown/70 mb-12">
              <h3 className="text-2xl font-playfair font-bold text-darkbrown mb-4">About the Venue</h3>
              <p>
                Grand Palace is one of the most luxurious wedding venues in Udaipur, offering a breathtaking view of Lake Pichola. With its majestic architecture and world-class amenities, it's the perfect setting for a royal Indian wedding.
              </p>
              <p>
                The palace features multiple banquet halls, expansive lush green gardens, and a stunning poolside area for pre-wedding functions.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-playfair font-bold text-darkbrown mb-6">Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {amenities.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-white rounded-xl border border-cream transition-all hover:shadow-md">
                    <div className="text-primary">{item.icon}</div>
                    <span className="font-semibold text-darkbrown">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-card shadow-2xl border border-cream sticky top-32">
              <div className="mb-8 p-6 bg-ivory rounded-2xl border border-cream">
                <p className="text-darkbrown/50 text-sm font-bold uppercase mb-1">Starting Price</p>
                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl font-bold text-darkbrown">₹2,00,000</span>
                  <span className="text-darkbrown/50 font-medium">/ day</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="p-4 bg-white border border-cream rounded-xl">
                  <p className="text-xs font-bold text-darkbrown/40 uppercase mb-1">Event Date</p>
                  <p className="font-bold text-darkbrown">Select Date</p>
                </div>
                <div className="p-4 bg-white border border-cream rounded-xl">
                  <p className="text-xs font-bold text-darkbrown/40 uppercase mb-1">Guests</p>
                  <p className="font-bold text-darkbrown">500 Guests</p>
                </div>
              </div>

              <button 
                onClick={() => onNavigate('payment')}
                className="w-full py-5 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 mb-4"
              >
                Check Availability
              </button>
              <button 
                onClick={() => onNavigate('payment')}
                className="w-full py-5 bg-secondary text-darkbrown rounded-xl font-bold text-lg hover:bg-secondary/90 transition-all shadow-xl shadow-secondary/20"
              >
                Book Now
              </button>
              
              <p className="text-center text-xs text-darkbrown/40 mt-6 px-4">
                You won't be charged yet. Our consultant will call you to finalize details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDetails;
