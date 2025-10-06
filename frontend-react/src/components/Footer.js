import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Heart
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-mystical-purple/30 border-t border-mystical-pink/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-alex-brush text-mystical-pink">SoulSeer</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              A community of gifted psychics providing ethical, compassionate spiritual guidance 
              to help souls find their path and discover their true purpose.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-mystical-pink transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-mystical-pink transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-mystical-pink transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-mystical-pink transition-colors duration-200">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-alex-brush text-mystical-pink">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/readers" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Psychic Readings
                </Link>
              </li>
              <li>
                <Link to="/readers" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Tarot Card Readings
                </Link>
              </li>
              <li>
                <Link to="/readers" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Astrology Readings
                </Link>
              </li>
              <li>
                <Link to="/readers" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Mediumship
                </Link>
              </li>
              <li>
                <Link to="/live" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Live Streams
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Spiritual Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-lg font-alex-brush text-mystical-pink">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/help" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/policies" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Safety Guidelines
                </Link>
              </li>
              <li>
                <Link to="/policies" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policies" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-alex-brush text-mystical-pink">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-4 h-4 text-mystical-pink" />
                <span className="text-sm">support@soulseer.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-4 h-4 text-mystical-pink" />
                <span className="text-sm">1-800-SOUL-SEE</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-4 h-4 text-mystical-pink" />
                <span className="text-sm">Available Worldwide</span>
              </div>
            </div>
            
            {/* Newsletter Signup */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white mb-2">Stay Connected</h4>
              <div className="flex space-x-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="input-field flex-1 py-2 px-3 text-sm"
                />
                <button className="btn-primary py-2 px-4 text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-mystical-pink/20 mt-12 pt-8">
          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm flex items-center space-x-1">
              <span>© {currentYear} SoulSeer. Made with</span>
              <Heart className="w-4 h-4 text-mystical-pink fill-current" />
              <span>for spiritual seekers worldwide.</span>
            </div>

            {/* Legal Links */}
            <div className="flex space-x-6">
              <Link to="/policies" className="text-gray-400 hover:text-mystical-pink transition-colors duration-200 text-sm">
                Privacy
              </Link>
              <Link to="/policies" className="text-gray-400 hover:text-mystical-pink transition-colors duration-200 text-sm">
                Terms
              </Link>
              <Link to="/policies" className="text-gray-400 hover:text-mystical-pink transition-colors duration-200 text-sm">
                Cookies
              </Link>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-6 text-xs text-gray-500 text-center">
            <p>
              SoulSeer readings are for entertainment purposes only. Our psychics provide guidance and insights 
              but cannot predict the future with certainty. Please use your own judgment when making important decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
