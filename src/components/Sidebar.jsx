import React from 'react';
import { 
  LayoutDashboard, Calendar, MapPin, Users, Package, 
  CreditCard, MessageSquare, User, LogOut, Settings, 
  BarChart3, ShieldCheck 
} from 'lucide-react';

const Sidebar = ({ onNavigate, currentPage, isAdmin = false }) => {
  const userLinks = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, id: 'dashboard' },
    { name: 'My Bookings', icon: <Calendar size={20} />, id: 'bookings' },
    { name: 'Venues', icon: <MapPin size={20} />, id: 'venues' },
    { name: 'Vendors', icon: <Users size={20} />, id: 'vendors' },
    { name: 'Packages', icon: <Package size={20} />, id: 'packages' },
    { name: 'Payments', icon: <CreditCard size={20} />, id: 'payments' },
    { name: 'Messages', icon: <MessageSquare size={20} />, id: 'messages' },
    { name: 'Profile', icon: <User size={20} />, id: 'profile' },
  ];

  const adminLinks = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, id: 'adminDashboard' },
    { name: 'Users', icon: <Users size={20} />, id: 'adminUsers' },
    { name: 'Venues', icon: <MapPin size={20} />, id: 'adminVenues' },
    { name: 'Vendors', icon: <ShieldCheck size={20} />, id: 'adminVendors' },
    { name: 'Bookings', icon: <Calendar size={20} />, id: 'adminBookings' },
    { name: 'Payments', icon: <CreditCard size={20} />, id: 'adminPayments' },
    { name: 'Reports', icon: <BarChart3 size={20} />, id: 'adminReports' },
    { name: 'Settings', icon: <Settings size={20} />, id: 'adminSettings' },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <div className={`w-64 fixed left-0 top-0 h-full ${isAdmin ? 'bg-darkbrown' : 'bg-primary'} text-cream p-6 flex flex-col z-50`}>
      <div className="mb-12 flex items-center space-x-3" onClick={() => onNavigate('landing')} style={{cursor: 'pointer'}}>
        <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center font-bold text-darkbrown text-2xl font-playfair">V</div>
        <span className="text-2xl font-bold tracking-widest font-playfair">VIVAHA</span>
      </div>

      <nav className="flex-grow">
        <ul className="space-y-4">
          {links.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => onNavigate(link.id)}
                className={`w-full flex items-center space-x-4 p-3 rounded-xl transition-all ${
                  currentPage === link.id 
                    ? 'bg-secondary text-darkbrown font-bold shadow-lg shadow-secondary/20' 
                    : 'hover:bg-white/10 text-cream/70'
                }`}
              >
                {link.icon}
                <span className="text-sm font-semibold">{link.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto border-t border-white/10 pt-6">
        <button 
          onClick={() => onNavigate('landing')}
          className="w-full flex items-center space-x-4 p-3 rounded-xl text-cream/70 hover:bg-white/10 transition-all"
        >
          <LogOut size={20} />
          <span className="text-sm font-semibold">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
