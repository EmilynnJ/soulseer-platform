import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Star, 
  MessageCircle, 
  Radio, 
  ShoppingBag, 
  Users, 
  Menu, 
  X, 
  User,
  LogOut,
  Settings
} from 'lucide-react';

const Navigation = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home', icon: Star },
    { href: '/readers', label: 'Readings', icon: MessageCircle },
    { href: '/live', label: 'Live', icon: Radio },
    { href: '/shop', label: 'Shop', icon: ShoppingBag },
    { href: '/community', label: 'Community', icon: Users },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-mystical-pink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-alex-brush text-mystical-pink">SoulSeer</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1 ${
                      isActive(item.href)
                        ? 'text-mystical-pink bg-mystical-pink/10'
                        : 'text-gray-300 hover:text-mystical-pink hover:bg-mystical-pink/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* User Menu */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6 space-x-3">
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center space-x-2 text-gray-300 hover:text-mystical-pink transition-colors duration-200"
                  >
                    {user?.avatar_url ? (
                      <img
                        src={user.avatar_url}
                        alt={user.full_name || user.email}
                        className="w-8 h-8 rounded-full object-cover border-2 border-mystical-pink/30"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-mystical-pink/20 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5" />
                      </div>
                    )}
                    <span className="text-sm font-medium">
                      {user?.first_name || user?.email?.split('@')[0]}
                    </span>
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg py-1 z-50 border border-mystical-pink/20">
                      <Link
                        to="/dashboard"
                        className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-mystical-pink/10 hover:text-mystical-pink"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Settings className="w-4 h-4 mr-2" />
                        Dashboard
                      </Link>
                      <Link
                        to="/messages"
                        className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-mystical-pink/10 hover:text-mystical-pink"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Messages
                      </Link>
                      <Link
                        to="/profile"
                        className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-mystical-pink/10 hover:text-mystical-pink"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User className="w-4 h-4 mr-2" />
                        Profile
                      </Link>
                      <div className="border-t border-mystical-pink/20 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-300 hover:bg-mystical-pink/10 hover:text-mystical-pink"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <button className="btn-secondary py-2 px-4 text-sm">
                    Sign In
                  </button>
                  <button className="btn-primary py-2 px-4 text-sm">
                    Join Now
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-mystical-pink hover:bg-mystical-pink/10 focus:outline-none focus:ring-2 focus:ring-mystical-pink"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-effect border-t border-mystical-pink/20">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 flex items-center space-x-2 ${
                    isActive(item.href)
                      ? 'text-mystical-pink bg-mystical-pink/10'
                      : 'text-gray-300 hover:text-mystical-pink hover:bg-mystical-pink/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            
            {isAuthenticated ? (
              <div className="pt-4 pb-3 border-t border-mystical-pink/20">
                <div className="flex items-center px-3 mb-3">
                  {user?.avatar_url ? (
                    <img
                      src={user.avatar_url}
                      alt={user.full_name || user.email}
                      className="w-10 h-10 rounded-full object-cover border-2 border-mystical-pink/30"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-mystical-pink/20 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-mystical-pink" />
                    </div>
                  )}
                  <div className="ml-3">
                    <div className="text-base font-medium text-white">
                      {user?.first_name || user?.email?.split('@')[0]}
                    </div>
                    <div className="text-sm text-gray-400">{user?.email}</div>
                  </div>
                </div>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center px-3 py-2 text-base font-medium text-gray-300 hover:text-mystical-pink hover:bg-mystical-pink/5"
                >
                  <Settings className="w-5 h-5 mr-2" />
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center w-full px-3 py-2 text-base font-medium text-gray-300 hover:text-mystical-pink hover:bg-mystical-pink/5"
                >
                  <LogOut className="w-5 h-5 mr-2" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="pt-4 pb-3 border-t border-mystical-pink/20">
                <div className="flex flex-col space-y-2 px-3">
                  <button className="btn-secondary py-2 px-4 text-sm w-full">
                    Sign In
                  </button>
                  <button className="btn-primary py-2 px-4 text-sm w-full">
                    Join Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
