import React from 'react';
import Sidebar from '../components/Sidebar';
import { Users, Calendar, IndianRupee, TrendingUp, Search, Bell } from 'lucide-react';

const AdminDashboard = ({ onNavigate, currentPage }) => {
  const stats = [
    { title: 'Total Users', value: '250', change: '+12%', icon: <Users /> },
    { title: 'Total Bookings', value: '180', change: '+8%', icon: <Calendar /> },
    { title: 'Revenue', value: '₹15,00,000', change: '+25%', icon: <IndianRupee /> },
    { title: 'Upcoming Events', value: '45', change: '+10%', icon: <TrendingUp /> },
  ];

  const bookings = [
    { id: '#HV001', user: 'Arjun Nair', venue: 'Grand Palace', date: '24 Dec 2026', amount: '₹2,00,000', status: 'Confirmed' },
    { id: '#HV002', user: 'Priya Mishra', venue: 'Lakeview Resort', date: '12 Jan 2027', amount: '₹1,20,000', status: 'Pending' },
    { id: '#HV003', user: 'Rohit Kumar', venue: 'Royal Convention', date: '15 Jan 2027', amount: '₹1,50,000', status: 'Confirmed' },
    { id: '#HV004', user: 'Sneha Raj', venue: 'Grand Palace', date: '20 Feb 2027', amount: '₹2,00,000', status: 'Cancelled' },
  ];

  return (
    <div className="flex bg-[#0f0a0a] min-h-screen text-cream">
      <Sidebar onNavigate={onNavigate} currentPage={currentPage} isAdmin={true} />
      
      <div className="flex-grow ml-64 p-10">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-playfair font-bold text-secondary">Admin Control Center</h1>
            <p className="text-cream/40">Real-time platform overview and management.</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/20" size={18} />
              <input type="text" placeholder="Search bookings..." className="pl-10 pr-4 py-2 bg-white/5 rounded-lg border border-white/10 focus:outline-none focus:border-secondary w-64" />
            </div>
            <button className="p-2 bg-white/5 border border-white/10 rounded-lg relative hover:bg-white/10">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-secondary rounded-full"></span>
            </button>
            <div className="flex items-center space-x-3 ml-4">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center font-bold text-darkbrown">AD</div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white/5 p-6 rounded-card border border-white/10 hover:border-secondary/50 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-secondary/10 rounded-lg text-secondary group-hover:scale-110 transition-transform">{stat.icon}</div>
                <span className="text-xs font-bold text-green-400">{stat.change}</span>
              </div>
              <p className="text-xs font-bold text-cream/40 uppercase tracking-widest mb-1">{stat.title}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Recent Bookings Table */}
          <div className="lg:col-span-2 bg-white/5 rounded-card p-8 border border-white/10">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-playfair font-bold">Recent Bookings</h3>
              <button className="text-sm font-bold text-secondary hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-cream/20 text-xs font-bold uppercase border-b border-white/10 pb-4">
                    <th className="pb-4">ID</th>
                    <th className="pb-4">User</th>
                    <th className="pb-4">Venue</th>
                    <th className="pb-4">Amount</th>
                    <th className="pb-4">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {bookings.map(b => (
                    <tr key={b.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                      <td className="py-4 font-mono text-secondary">{b.id}</td>
                      <td className="py-4 font-bold">{b.user}</td>
                      <td className="py-4 text-cream/60">{b.venue}</td>
                      <td className="py-4 font-bold">{b.amount}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                          b.status === 'Confirmed' ? 'bg-green-500/10 text-green-400' : 
                          b.status === 'Pending' ? 'bg-orange-500/10 text-orange-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Revenue Chart Placeholder */}
          <div className="bg-white/5 rounded-card p-8 border border-white/10">
            <h3 className="text-xl font-playfair font-bold mb-8">Revenue Overview</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                <div key={i} className="w-full relative group">
                  <div 
                    style={{ height: `${h}%` }} 
                    className="w-full bg-secondary/20 rounded-t-lg group-hover:bg-secondary transition-all"
                  ></div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold">
                    {h}k
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-6 text-[10px] font-bold text-cream/20 uppercase tracking-widest">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
