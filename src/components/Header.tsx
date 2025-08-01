import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const location = useLocation();
  
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navigation = [
    { name: 'Inicio', href: '/' },
    { name: 'Catálogo', href: '/catalog' },
    { name: 'Anillos', href: '/catalog?category=anillos' },
    { name: 'Collares', href: '/catalog?category=collares' },
    { name: 'Pulseras', href: '/catalog?category=pulseras' },
    { name: 'Aretes', href: '/catalog?category=aretes' },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-luxury border-b border-pearl-200 sticky top-0 z-50 transition-all duration-300 safe-area-inset-top">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-luxury-400 via-luxury-500 to-luxury-600 rounded-full flex items-center justify-center shadow-glow-gold hover:shadow-glow-gold transition-all duration-300 hover:scale-110">
              <span className="text-white font-bold text-xs sm:text-sm tracking-wider">SP</span>
            </div>
            <span className="font-playfair text-lg sm:text-xl font-bold bg-gradient-to-r from-luxury-600 to-luxury-800 bg-clip-text text-transparent">Santa Platána</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-luxury-600 group ${
                  location.pathname === item.href
                    ? 'text-luxury-600'
                    : 'text-gray-700'
                }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-luxury-400 to-luxury-600 transform transition-transform duration-300 ${
                  location.pathname === item.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-luxury-50 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-glow-gold hidden sm:block">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 hover:text-luxury-600 transition-colors duration-300" />
            </button>
            
            <Link
              to="/cart"
              className="p-2 hover:bg-luxury-50 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-glow-gold relative group"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 group-hover:text-luxury-600 transition-colors duration-300" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-luxury-500 to-luxury-600 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center animate-pulse-slow shadow-glow-gold text-[10px] sm:text-xs">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link
              to="/admin"
              className="p-2 hover:bg-luxury-50 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-glow-gold group hidden sm:block"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 group-hover:text-luxury-600 transition-colors duration-300" />
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-luxury-50 rounded-full transition-all duration-300 hover:scale-110 ml-2"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-gray-600 hover:text-luxury-600 transition-colors duration-300" />
              ) : (
                <Menu className="w-5 h-5 text-gray-600 hover:text-luxury-600 transition-colors duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-pearl-200 py-4 bg-white/95 backdrop-blur-sm animate-slide-up">
            <nav className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-4 text-base font-medium transition-all duration-300 hover:text-luxury-600 hover:bg-luxury-50 rounded-lg mx-2 active:bg-luxury-100 ${
                    location.pathname === item.href
                      ? 'text-luxury-600 bg-luxury-50 shadow-inner-luxury'
                      : 'text-gray-700'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile-only links */}
              <div className="border-t border-pearl-200 mt-4 pt-4 mx-2">
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-4 text-base font-medium text-gray-700 hover:text-luxury-600 hover:bg-luxury-50 rounded-lg block transition-all duration-300"
                >
                  Administración
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;