import React from 'react';
import { PackageCard } from '../components/Cards';

const Packages = ({ onNavigate }) => {
  const packages = [
    {
      type: 'Silver',
      price: '50,000',
      includes: ['Venue Scouting', 'Basic Decoration', 'Traditional Catering', 'Standard Photography'],
      recommended: false
    },
    {
      type: 'Gold',
      price: '1,00,000',
      includes: ['Premium Venue Selection', 'Theme Decoration', 'Multi-cuisine Catering', 'Candid Photography', 'Lounge Makeup'],
      recommended: true
    },
    {
      type: 'Platinum',
      price: '1,75,000',
      includes: ['Luxury Palace/Resort', 'Designer Decoration', 'Gourmet Catering', 'Cinematic Film & VR', 'Celebrity Makeup', 'Live Music & DJ'],
      recommended: false
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-playfair font-bold text-darkbrown mb-6">Wedding Packages</h1>
          <p className="text-darkbrown/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Choose from our carefully curated sets of services designed to fit every dream and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {packages.map((pkg, index) => (
            <PackageCard key={index} {...pkg} onBook={() => onNavigate('payment')} />
          ))}
        </div>

        <div className="mt-24 p-12 bg-primary rounded-card text-center text-cream relative overflow-hidden">
          <div className="mandala-pattern absolute inset-0 opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-playfair font-bold mb-4">Need a Custom Package?</h2>
            <p className="mb-8 text-cream/70">Our wedding planners are ready to help you create a tailormade experience.</p>
            <button className="px-10 py-4 bg-secondary text-darkbrown font-bold rounded-full hover:bg-white transition-all shadow-xl shadow-black/20">
              Talk to a Planner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Packages;
