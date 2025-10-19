import React from 'react';
import { LogOut, User, Crown, Sparkles } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { cn } from '../../utils/cn';

export const Header: React.FC = () => {
  const { user, logout } = useAuthStore();

  return (
    <header className="glass-card border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <img 
              src="/circle logo.png" 
              alt="Ubuntu 2025 Logo" 
              className="w-16 h-16 object-contain drop-shadow-lg"
            />
            <div>
              <h1 className="text-2xl font-bold gradient-text">Ubuntu 2025</h1>
              <p className="text-sm text-gray-600 font-medium">Official Events Dashboard</p>
            </div>
          </div>

          {/* User Info & Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                user?.role === 'admin' ? 'bg-ubuntu-100 text-ubuntu-600' : 'bg-cosmic-100 text-cosmic-600'
              )}>
                {user?.role === 'admin' ? <Crown className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div className="hidden md:block min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">
                  {user?.role === 'admin' ? 'Admin Panel' : 'Student Dashboard'}
                </p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>

            <button
              onClick={logout}
              className="flex items-center gap-2 px-2 sm:px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-white/50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
