import React from 'react';
import { VenueCard } from '../components/Cards';
import { Camera, Utensils, Flower2, Music, Sparkles, UserCheck } from 'lucide-react';

const Landing = ({ onNavigate, images }) => {
  const services = [
    { name: 'Venue Booking', icon: <Sparkles className="text-primary" /> },
    { name: 'Catering', icon: <Utensils className="text-primary" /> },
    { name: 'Decoration', icon: <Flower2 className="text-primary" /> },
    { name: 'Photography', icon: <Camera className="text-primary" /> },
    { name: 'Makeup', icon: <UserCheck className="text-primary" /> },
    { name: 'Entertainment', icon: <Music className="text-primary" /> },
  ];

  const featuredVenues = [
    { id: 1, name: 'Grand Palace', location: 'Udaipur, Rajasthan', capacity: 1000, price: '2,00,000', rating: 4.9, image: images.venue_grand_palace },
    { id: 2, name: 'Royal Convention Center', location: 'Jaipur, Rajasthan', capacity: 800, price: '1,50,000', rating: 4.8, image: images.venue_royal_convention },
    { id: 3, name: 'Lakeview Resort', location: 'Kerala', capacity: 500, price: '1,20,000', rating: 4.7, image: images.venue_lakeview_resort },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={images.vivaha_hero_wedding} alt="Wedding" className="w-full h-full object-cover scale-105 animate-slow-zoom" />
          <div className="absolute inset-0 bg-gradient-to-r from-darkbrown/80 via-darkbrown/40 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-8">
              Your <span className="text-secondary italic">Dream Wedding</span> Starts Here
            </h1>
            <p className="text-xl text-cream/80 mb-10 leading-relaxed font-light">
              From beautiful venues to trusted vendors, we make your special day unforgettable. Experience luxury and tradition in perfect harmony.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onNavigate('venues')}
                className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
              >
                Explore Venues
              </button>
              <button 
                onClick={() => onNavigate('packages')}
                className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-darkbrown transition-all"
              >
                View Packages
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="mandala-pattern absolute inset-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-darkbrown mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
            <p className="text-darkbrown/60 max-w-xl mx-auto">Everything you need to plan a spectacular wedding, curated with care and excellence.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {services.map((service, index) => (
              <div key={index} className="flex flex-col items-center p-8 bg-ivory rounded-card hover:bg-cream/40 transition-all cursor-pointer group hover:shadow-lg">
                <div className="mb-4 transform group-hover:scale-110 transition-transform">
                  {React.cloneElement(service.icon, { size: 40 })}
                </div>
                <span className="text-sm font-semibold text-darkbrown text-center">{service.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Venues */}
      <section className="py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-bold text-darkbrown mb-2 text-primary">Featured Venues</h2>
              <p className="text-darkbrown/60">Discover the most sought-after locations for your celebration.</p>
            </div>
            <button onClick={() => onNavigate('venues')} className="text-primary font-bold border-b-2 border-primary pb-1 hover:text-secondary hover:border-secondary transition-all">
              View All Venues
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredVenues.map(venue => (
              <VenueCard key={venue.id} {...venue} onDetails={() => onNavigate('venueDetails')} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Sparkles className="text-secondary mx-auto mb-8" size={48} />
          <h2 className="text-4xl font-bold text-darkbrown mb-12">Happy Couples</h2>
          <div className="italic text-2xl font-playfair text-darkbrown/80 leading-relaxed mb-8">
            "Vivaha made our wedding planning so seamless. The venue they helped us find was breathtaking, and every vendor they recommended was professional and exceeded our expectations!"
          </div>
          <p className="font-bold text-primary font-poppins">— Ananya & Rohan, Udaipur</p>
        </div>
      </section>
    </div>
  );
};

export default Landing;
