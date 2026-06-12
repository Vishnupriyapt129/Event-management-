import React from 'react';

const Login = ({ onNavigate, images }) => {
  return (
    <div className="flex min-h-screen bg-ivory">
      {/* Left Side: Illustration */}
      <div className="hidden lg:flex w-1/2 bg-primary relative items-center justify-center p-12 overflow-hidden">
        <div className="mandala-pattern absolute inset-0 opacity-10"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold text-secondary mb-8 tracking-wider">VIVAHA</h1>
          <img 
            src={images.wedding_illustration_login} 
            alt="Wedding Illustration" 
            className="max-w-md mx-auto mb-12 drop-shadow-2xl"
          />
          <h2 className="text-3xl font-playfair text-cream mb-4">Welcome Back!</h2>
          <p className="text-cream/60 max-w-sm mx-auto">Login to continue planning your perfect wedding journey with us.</p>
        </div>
        {/* Decorative mandalas */}
        <div className="absolute -top-24 -left-24 w-64 h-64 border-2 border-secondary/20 rounded-full"></div>
        <div className="absolute -bottom-24 -right-24 w-64 h-64 border-2 border-secondary/20 rounded-full"></div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="max-w-md w-full bg-white p-10 rounded-card shadow-premium border border-cream">
          <div className="text-center md:text-left mb-10">
            <h2 className="text-3xl font-playfair font-bold text-darkbrown mb-2">Login</h2>
            <p className="text-darkbrown/50">Please enter your details to access your account.</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); onNavigate('dashboard'); }} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-darkbrown/70 mb-2">Email Address</label>
              <input 
                type="email" 
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-ivory border border-cream rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                required
              />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-darkbrown/70">Password</label>
                <a href="#" className="text-xs text-primary font-bold hover:underline">Forgot Password?</a>
              </div>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-ivory border border-cream rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                required
              />
            </div>

            <div className="flex items-center">
              <input type="checkbox" id="remember" className="w-4 h-4 text-primary border-cream rounded focus:ring-primary" />
              <label htmlFor="remember" className="ml-2 text-sm text-darkbrown/60">Remember me</label>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
            >
              Login
            </button>
            
            <div className="relative my-8 text-center text-sm text-darkbrown/40">
              <span className="bg-white px-4 relative z-10 font-medium">Or continue with</span>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-cream"></div>
            </div>

            <button 
              type="button"
              className="w-full py-3 border border-cream rounded-xl flex items-center justify-center space-x-3 hover:bg-ivory transition-all font-semibold text-darkbrown"
            >
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
              <span>Continue with Google</span>
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-darkbrown/60 text-primary">
            Don't have an account? <a href="#" className="font-bold text-primary hover:underline">Create Account</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
