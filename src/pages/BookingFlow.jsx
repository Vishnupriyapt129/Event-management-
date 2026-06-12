import React, { useState } from 'react';
import { CreditCard, CheckCircle2, ChevronRight, Home, Calendar } from 'lucide-react';

export const Payment = ({ onNavigate }) => {
  const [method, setMethod] = useState('upi');

  return (
    <div className="pt-32 pb-24 bg-ivory min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Summary */}
          <div className="bg-white p-10 rounded-card shadow-premium border border-cream h-fit">
            <h2 className="text-2xl font-playfair font-bold text-darkbrown mb-8">Booking Summary</h2>
            <div className="space-y-6 mb-8 pb-8 border-b border-cream">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-darkbrown">Grand Palace, Udaipur</p>
                  <p className="text-sm text-darkbrown/50">24th Dec 2026 • 500 Guests</p>
                </div>
                <p className="font-bold text-darkbrown">₹2,00,000</p>
              </div>
              <div className="flex justify-between">
                <p className="text-darkbrown/60">Catering (Silver)</p>
                <p className="font-semibold text-darkbrown">₹50,000</p>
              </div>
              <div className="flex justify-between">
                <p className="text-darkbrown/60">Decoration (Theme)</p>
                <p className="font-semibold text-darkbrown">₹30,000</p>
              </div>
              <div className="flex justify-between">
                <p className="text-darkbrown/60">Service Fee</p>
                <p className="font-semibold text-darkbrown">₹5,000</p>
              </div>
            </div>
            <div className="flex justify-between items-center text-2xl font-bold">
              <span className="text-darkbrown">Total Amount</span>
              <span className="text-primary">₹2,85,000</span>
            </div>
          </div>

          {/* Payment Options */}
          <div className="space-y-6">
            <h2 className="text-2xl font-playfair font-bold text-darkbrown mb-4">Payment Method</h2>
            
            <div className="grid grid-cols-1 gap-4">
              {['upi', 'card', 'netbanking'].map((m) => (
                <div 
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`p-6 border-2 rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                    method === m ? 'border-primary bg-primary/5' : 'border-cream bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      method === m ? 'border-primary' : 'border-cream'
                    }`}>
                      {method === m && <div className="w-3 h-3 rounded-full bg-primary"></div>}
                    </div>
                    <span className="font-bold uppercase text-sm tracking-widest text-darkbrown">{m === 'upi' ? 'UPI / QR Code' : m === 'card' ? 'Credit / Debit Card' : 'Net Banking'}</span>
                  </div>
                  {m === 'card' && <div className="flex space-x-1"><div className="w-8 h-5 bg-blue-600 rounded"></div><div className="w-8 h-5 bg-orange-500 rounded"></div></div>}
                </div>
              ))}
            </div>

            {method === 'card' && (
              <div className="p-6 bg-white border border-cream rounded-2xl space-y-4 animate-fade-in">
                <input type="text" placeholder="Card Number" className="w-full px-4 py-3 bg-ivory border border-cream rounded-lg focus:outline-none focus:border-primary" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-ivory border border-cream rounded-lg focus:outline-none focus:border-primary" />
                  <input type="text" placeholder="CVV" className="w-full px-4 py-3 bg-ivory border border-cream rounded-lg focus:outline-none focus:border-primary" />
                </div>
              </div>
            )}

            <button 
              onClick={() => onNavigate('confirmation')}
              className="w-full py-5 bg-primary text-white rounded-xl font-bold text-xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 mt-10"
            >
              Pay ₹2,85,000
            </button>
            <p className="text-center text-xs text-darkbrown/40">Secure encryption by Razorpay</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Confirmation = ({ onNavigate }) => (
  <div className="pt-32 pb-24 bg-ivory min-h-screen flex items-center justify-center">
    <div className="max-w-lg w-full bg-white p-12 rounded-card shadow-2xl border border-cream text-center relative overflow-hidden">
      <div className="mandala-pattern absolute inset-0 opacity-5"></div>
      <div className="relative z-10">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
          <CheckCircle2 size={64} />
        </div>
        <h1 className="text-4xl font-playfair font-bold text-darkbrown mb-4">Booking Confirmed!</h1>
        <p className="text-darkbrown/60 mb-10 text-lg">Your dream wedding is now officially on our calendar. A confirmation email has been sent to you.</p>
        
        <div className="bg-ivory p-6 rounded-2xl border border-cream mb-10 text-left space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-darkbrown/50 font-bold uppercase">Booking ID</span>
            <span className="text-darkbrown font-bold font-mono">#VN12345</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-darkbrown/50 font-bold uppercase">Venue</span>
            <span className="text-darkbrown font-bold">Grand Palace, Udaipur</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-darkbrown/50 font-bold uppercase">Date</span>
            <span className="text-darkbrown font-bold">24th December 2026</span>
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg hover:bg-primary/90 transition-all flex items-center justify-center space-x-2"
          >
            <span>View My Dashboard</span>
            <ChevronRight size={18} />
          </button>
          <button 
            onClick={() => onNavigate('landing')}
            className="w-full py-4 bg-white text-darkbrown border border-cream rounded-xl font-bold hover:bg-ivory transition-all flex items-center justify-center space-x-2"
          >
            <Home size={18} />
            <span>Return to Home</span>
          </button>
        </div>
      </div>
    </div>
  </div>
);
