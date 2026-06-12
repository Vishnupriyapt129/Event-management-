import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-darkbrown text-cream pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-playfair font-bold text-secondary mb-6">VIVAHA</h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              Your one-stop destination for premium Indian wedding planning. We bring together the finest venues and vendors to make your dream wedding a reality.
            </p>
          </div>
          
          <div>
            <h4 className="text-secondary font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-cream/70">
              <li><a href="#" className="hover:text-secondary transition-colors">Venues</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Vendors</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Packages</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Planning Tools</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-secondary font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-cream/70">
              <li>info@vivaha.com</li>
              <li>+91 98765 43210</li>
              <li>123 Luxury Lane, Udaipur, Rajasthan</li>
            </ul>
          </div>

          <div>
            <h4 className="text-secondary font-semibold mb-6">Newsletter</h4>
            <p className="text-sm text-cream/70 mb-4">Subscribe for luxury wedding inspiration.</p>
            <div className="flex">
              <input type="email" placeholder="Your email" className="bg-cream/10 border border-cream/20 rounded-l-lg px-4 py-2 w-full focus:outline-none focus:border-secondary transition-colors text-white" />
              <button className="bg-secondary text-darkbrown px-4 py-2 rounded-r-lg font-semibold hover:bg-secondary/90 transition-colors">Join</button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-cream/40">
          <p>© 2026 VIVAHA Marriage & Event Management. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
