import React from 'react';
import { MapPin, Users, Star, Heart } from 'lucide-react';

export const VenueCard = ({ name, location, capacity, price, image, rating, onDetails }) => (
  <div className="bg-white rounded-card overflow-hidden shadow-premium hover:shadow-2xl transition-all duration-300 group">
    <div className="relative h-64 overflow-hidden">
      <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-primary transition-all">
        <Heart size={20} />
      </button>
      <div className="absolute bottom-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
        ₹{price} / Day
      </div>
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-playfair font-bold text-darkbrown">{name}</h3>
        <div className="flex items-center text-secondary">
          <Star size={16} fill="currentColor" />
          <span className="ml-1 text-sm font-bold">{rating}</span>
        </div>
      </div>
      <div className="flex items-center text-darkbrown/60 text-sm mb-4 space-x-4">
        <div className="flex items-center">
          <MapPin size={14} className="mr-1" />
          {location}
        </div>
        <div className="flex items-center">
          <Users size={14} className="mr-1" />
          {capacity} Guests
        </div>
      </div>
      <button 
        onClick={onDetails}
        className="w-full py-3 border border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-all duration-300"
      >
        View Details
      </button>
    </div>
  </div>
);

export const VendorCard = ({ name, category, rating, price, image, onDetails }) => (
  <div className="bg-white rounded-card overflow-hidden shadow-premium hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
    <div className="relative h-48 overflow-hidden">
      <img src={image} alt={name} className="w-full h-full object-cover" />
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-primary text-xs font-bold shadow-sm">
        {category}
      </div>
    </div>
    <div className="p-5 flex-grow flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-center mb-1">
          <h3 className="font-playfair font-bold text-lg text-darkbrown leading-tight">{name}</h3>
          <div className="flex items-center text-secondary">
            <Star size={14} fill="currentColor" />
            <span className="ml-1 text-xs font-bold">{rating}</span>
          </div>
        </div>
        <p className="text-darkbrown/50 text-sm mb-4">Starting from ₹{price}</p>
      </div>
      <button 
        onClick={onDetails}
        className="w-full py-2.5 bg-cream/30 text-primary text-sm font-semibold rounded-lg hover:bg-primary hover:text-white transition-all"
      >
        View Profile
      </button>
    </div>
  </div>
);

export const PackageCard = ({ type, price, includes, recommended, onBook }) => (
  <div className={`relative bg-white rounded-card p-8 shadow-premium border-2 transition-all ${recommended ? 'border-secondary scale-105 z-10' : 'border-transparent'}`}>
    {recommended && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-darkbrown text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
        Most Popular
      </div>
    )}
    <h3 className="text-2xl font-playfair font-bold text-primary mb-2 text-center">{type} Package</h3>
    <div className="text-center mb-8">
      <span className="text-4xl font-bold text-darkbrown">₹{price}</span>
      <span className="text-darkbrown/50 text-sm ml-1">/ Event</span>
    </div>
    <ul className="space-y-4 mb-10">
      {includes.map((item, index) => (
        <li key={index} className="flex items-center text-darkbrown/70 text-sm">
          <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center mr-3 flex-shrink-0">
            <div className="w-2 h-2 rounded-full bg-secondary"></div>
          </div>
          {item}
        </li>
      ))}
    </ul>
    <button 
      onClick={onBook}
      className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg ${recommended ? 'bg-primary text-white hover:bg-primary/90 shadow-primary/20' : 'bg-darkbrown text-cream hover:bg-darkbrown/90 shadow-darkbrown/20'}`}
    >
      Book Now
    </button>
  </div>
);
