import React, { useState } from 'react';
import { LogIn, Mail, Lock, AlertTriangle } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { cn } from '../../utils/cn';

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const login = useAuthStore(state => state.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const success = login(email, password);
    
    if (!success) {
      setError('Invalid credentials. Please try again.');
    }
    
    setIsLoading(false);
  };


  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-purple-600/20 to-pink-600/20"></div>
      </div>
      
      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-ubuntu-500/30 to-cosmic-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20h20v20H20V20zm-20 0h20v20H0V20z'/%3E%3C/g%3E%3C/svg%3E")`,
               backgroundSize: '40px 40px'
             }}>
        </div>
      </div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="mb-8">
            <img 
              src="/circle%20logo.png" 
              alt="Ubuntu 2025 Logo" 
              className="w-32 h-32 md:w-36 md:h-36 object-contain mx-auto animate-float drop-shadow-2xl hover:scale-110 transition-transform duration-500"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent mb-3 animate-slide-up">
            Ubuntu 2025
          </h1>
          <p className="text-white/80 font-medium text-lg md:text-xl animate-slide-up" style={{animationDelay: '0.2s'}}>
            Official College Fest Events Dashboard
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="relative rounded-3xl p-8 space-y-6 overflow-hidden animate-scale-in" style={{animationDelay: '0.4s'}}>
          {/* Glassmorphism Background */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl"></div>
          
          {/* Subtle Logo Watermark */}
          <div className="absolute inset-0 z-0 opacity-5">
            <div 
              className="w-full h-full bg-contain bg-center bg-no-repeat"
              style={{
                backgroundImage: 'url("/circle%20logo.png")',
                backgroundSize: '200px 200px',
                backgroundPosition: 'center'
              }}
            ></div>
          </div>
          
          {/* Form Content */}
          <div className="relative z-10">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
              <p className="text-white/70">Sign in to access the dashboard</p>
            </div>

            {error && (
              <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 text-red-100 px-4 py-3 rounded-xl text-sm animate-shake">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 mobile-icon" />
                  {error}
                </div>
              </div>
            )}

            <div className="space-y-5">
              <div className="group">
                <label className="block text-sm font-medium text-white/90 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5 group-focus-within:text-ubuntu-400 transition-colors z-10 mobile-icon" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:ring-2 focus:ring-ubuntu-400 focus:border-ubuntu-400 transition-all duration-300 text-white placeholder-white/50 hover:bg-white/15"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-white/90 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5 group-focus-within:text-ubuntu-400 transition-colors z-10 mobile-icon" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:ring-2 focus:ring-ubuntu-400 focus:border-ubuntu-400 transition-all duration-300 text-white placeholder-white/50 hover:bg-white/15"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full mt-8 py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 relative overflow-hidden group",
                "bg-gradient-to-r from-ubuntu-500 via-cosmic-500 to-purple-600",
                "hover:shadow-2xl hover:shadow-ubuntu-500/25 hover:scale-[1.02]", 
                "active:scale-[0.98] active:shadow-xl active:shadow-ubuntu-500/30",
                "focus:outline-none focus:ring-4 focus:ring-ubuntu-400/50",
                "touch-manipulation select-none",
                "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:active:scale-100",
                "flex items-center justify-center gap-3 text-lg"
              )}
              style={{
                WebkitTapHighlightColor: 'transparent',
                WebkitTouchCallout: 'none',
                WebkitUserSelect: 'none',
                userSelect: 'none'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-5 h-5 mobile-icon" />
                  Sign In
                </>
              )}
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="text-center mt-8 animate-fade-in" style={{animationDelay: '0.8s'}}>
          <div className="flex items-center justify-between max-w-md mx-auto">
            {/* Left side - empty for balance */}
            <div className="w-8 h-8"></div>
            
            {/* Center - Main footer text */}
            <div className="text-center">
              <p className="text-white/80 text-sm font-medium">
                Ubuntu@2025 Dashboard Developed By{' '}
                <a 
                  href="https://www.linkedin.com/in/ajayprajapatii/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-ubuntu-300 transition-all duration-300 hover:scale-105 inline-block cursor-pointer"
                >
                  Ajay Prajapati
                </a>
              </p>
            </div>
            
            {/* Right side - Instagram logo */}
            <div className="flex items-center">
              <a 
                href="https://www.instagram.com/ubuntu.pvc/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform duration-300 hover:shadow-lg rounded-lg p-1"
              >
                <img 
                  src="/Instagram.png" 
                  alt="Ubuntu Instagram" 
                  className="w-8 h-8 object-contain hover:opacity-80 transition-opacity duration-300 filter brightness-0 invert"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
