import React from 'react';
import Sidebar from '../components/Sidebar';
import { Bell, Search, TrendingUp, Calendar, CreditCard, MessageSquare, ArrowRight } from 'lucide-react';

const UserDashboard = ({ onNavigate, images, currentPage }) => {
  const stats = [
    { title: 'Upcoming Events', value: '1', icon: <Calendar className="text-primary" />, color: 'bg-primary/10' },
    { title: 'Total Bookings', value: '05', icon: <TrendingUp className="text-secondary" />, color: 'bg-secondary/10' },
    { title: 'Pending Payments', value: '₹45,000', icon: <CreditCard className="text-primary" />, color: 'bg-primary/10' },
    { title: 'Notifications', value: '08', icon: <Bell className="text-secondary" />, color: 'bg-secondary/10' },
  ];

  const recentBookings = [
    { id: 1, venue: 'Grand Palace', date: '24 Oct 2026', status: 'Confirmed', price: '₹2,00,000' },
    { id: 2, venue: 'Royal Convention', date: '15 Nov 2026', status: 'Pending', price: '₹1,50,000' },
  ];

  return (
    <div className="flex bg-ivory min-h-screen">
      <Sidebar onNavigate={onNavigate} currentPage={currentPage} />
      
      <div className="flex-grow ml-64 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-playfair font-bold text-darkbrown">Welcome, Anjali! 👋</h1>
            <p className="text-darkbrown/50">Here's what's happening with your wedding planning.</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-darkbrown/40" size={18} />
              <input type="text" placeholder="Search anything..." className="pl-10 pr-4 py-2 bg-white rounded-full border border-cream focus:outline-none focus:border-primary w-64 shadow-sm" />
            </div>
            <button className="p-2 bg-white border border-cream rounded-full relative hover:bg-cream/20 transition-all">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-3 h-3 bg-primary border-2 border-white rounded-full"></span>
            </button>
            <div className="flex items-center space-x-3 border-l pl-6 border-cream">
              <div className="text-right">
                <p className="text-sm font-bold text-darkbrown">Anjali Nair</p>
                <p className="text-xs text-darkbrown/50 font-medium">Standard Member</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-secondary overflow-hidden shadow-md">
                <img src="https://ui-avatars.com/api/?name=Anjali+Nair&background=D4AF37&color=fff" alt="Avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-card shadow-premium border border-cream flex items-center space-x-4">
              <div className={`p-4 rounded-2xl ${stat.color}`}>{stat.icon}</div>
              <div>
                <p className="text-xs font-bold text-darkbrown/40 uppercase tracking-wider">{stat.title}</p>
                <p className="text-2xl font-bold text-darkbrown">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Upcoming Event Card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-card overflow-hidden shadow-premium border border-cream mb-10">
              <div className="bg-primary p-6 text-white flex justify-between items-center">
                <h2 className="text-xl font-bold font-playfair">Main Wedding Event</h2>
                <span className="bg-secondary text-darkbrown text-xs font-bold px-3 py-1 rounded-full uppercase">132 Days to go</span>
              </div>
              <div className="p-8">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden shadow-lg transform rotate-2">
                    <img src={images.venue_grand_palace} alt="Wedding Venue" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-playfair font-bold text-darkbrown mb-4">Anjali & Rohit Wedding</h3>
                    <div className="grid grid-cols-2 gap-y-4 text-sm">
                      <div>
                        <p className="text-darkbrown/40 font-bold uppercase text-[10px]">Date</p>
                        <p className="font-semibold text-darkbrown">24th December 2026</p>
                      </div>
                      <div>
                        <p className="text-darkbrown/40 font-bold uppercase text-[10px]">Venue</p>
                        <p className="font-semibold text-darkbrown">Grand Palace, Kochi</p>
                      </div>
                      <div>
                        <p className="text-darkbrown/40 font-bold uppercase text-[10px]">Vendors</p>
                        <p className="font-semibold text-darkbrown">12 Confirmed</p>
                      </div>
                      <div>
                        <p className="text-darkbrown/40 font-bold uppercase text-[10px]">Budget</p>
                        <p className="font-semibold text-primary">₹3,50,000 / ₹5,00,000</p>
                      </div>
                    </div>
                    <button onClick={() => onNavigate('venueDetails')} className="mt-6 flex items-center space-x-2 text-primary font-bold hover:translate-x-2 transition-transform">
                      <span>View Details</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Bookings Table */}
            <div className="bg-white rounded-card p-8 shadow-premium border border-cream">
              <h3 className="text-xl font-playfair font-bold mb-6 text-darkbrown">Recent Bookings</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-darkbrown/40 text-xs font-bold uppercase tracking-wider border-b border-cream">
                      <th className="pb-4">Venue/Vendor</th>
                      <th className="pb-4">Date</th>
                      <th className="pb-4">Amount</th>
                      <th className="pb-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {recentBookings.map(booking => (
                      <tr key={booking.id} className="border-b border-cream/50 last:border-0 hover:bg-ivory/50 transition-colors">
                        <td className="py-4 font-bold text-darkbrown">{booking.venue}</td>
                        <td className="py-4 text-darkbrown/60">{booking.date}</td>
                        <td className="py-4 font-bold text-darkbrown">{booking.price}</td>
                        <td className="py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                            booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column: Activity/Messages */}
          <div>
            <div className="bg-darkbrown text-cream p-8 rounded-card shadow-2xl mb-8 relative overflow-hidden">
              <div className="mandala-pattern absolute inset-0 opacity-10"></div>
              <div className="relative z-10">
                <h3 className="text-xl font-playfair font-bold text-secondary mb-6">Expert Help</h3>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-full border-2 border-secondary overflow-hidden">
                    <img src="https://ui-avatars.com/api/?name=Priya+M&background=800020&color=fff" alt="Agent" />
                  </div>
                  <div>
                    <p className="font-bold">Priya Malhotra</p>
                    <p className="text-xs text-cream/50 font-medium">Wedding Consultant</p>
                  </div>
                </div>
                <p className="text-sm text-cream/70 leading-relaxed mb-6 italic">
                  "Hi Anjali! I've reviewed your decoration choices. Would you like to see some new orchid arrangements?"
                </p>
                <button className="w-full py-3 bg-secondary text-darkbrown font-bold rounded-lg hover:bg-secondary/90 transition-all flex items-center justify-center space-x-2">
                  <MessageSquare size={18} />
                  <span>Reply Now</span>
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-card border border-cream shadow-premium">
              <h3 className="text-lg font-playfair font-bold text-darkbrown mb-6">Recent Activity</h3>
              <div className="space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <div>
                      <p className="text-sm font-semibold text-darkbrown leading-tight">Booked 'Grand Palace' for Wedding</p>
                      <p className="text-xs text-darkbrown/40">2 hours ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
