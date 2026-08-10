import React, { useState } from 'react';
import { CartItem } from '../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  cart: CartItem[];
  onOpenSearch: () => void;
  onOpenTestRide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  cart,
  onOpenSearch,
  onOpenTestRide
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { id: 'home', label: 'Story' },
    { id: 'models', label: 'Models Catalog' },
    { id: 'studio', label: '3D Studio' },
    { id: 'about', label: 'Craftsmanship' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#f9f9f9]/90 backdrop-blur-md border-b border-[#c4c6cf]/30 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <button
            onClick={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-[#002147] text-white flex items-center justify-center font-serif font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
              V
            </div>
            <div>
              <span className="font-serif font-bold text-xl tracking-wider text-[#000a1e] block leading-none">
                VESPA
              </span>
              <span className="text-[10px] tracking-[0.25em] font-medium text-[#44474e] uppercase block mt-1">
                HERITAGE • 1946
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const active = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setCurrentView(link.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-sm tracking-wide font-medium transition-colors relative py-1 ${
                    active
                      ? 'text-[#002147] font-semibold'
                      : 'text-[#44474e] hover:text-[#000a1e]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#002147] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#44474e] hover:text-[#000a1e] hover:bg-black/5 rounded-full transition-colors"
              title="Search Vespa models"
            >
              <span className="material-symbols-outlined text-2xl">search</span>
            </button>

            {/* Test Ride Action Button */}
            <button
              onClick={onOpenTestRide}
              className="hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#002147] text-[#002147] hover:bg-[#002147] hover:text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm"
            >
              <span className="material-symbols-outlined text-base">two_wheeler</span>
              Book Test Ride
            </button>

            {/* Cart Icon & Badge */}
            <button
              onClick={() => {
                setCurrentView('cart');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="relative p-2 text-[#44474e] hover:text-[#000a1e] hover:bg-black/5 rounded-full transition-colors"
              title="View Cart"
            >
              <span className="material-symbols-outlined text-2xl">shopping_bag</span>
              {totalCartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-[#002147] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-scaleIn">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#44474e] hover:text-[#000a1e] rounded-lg"
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#c4c6cf]/40 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setCurrentView(link.id);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentView === link.id
                  ? 'bg-[#002147]/10 text-[#002147] font-semibold'
                  : 'text-[#44474e] hover:bg-gray-100'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-gray-200">
            <button
              onClick={() => {
                onOpenTestRide();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#002147] text-white rounded-lg text-xs font-semibold uppercase tracking-wider shadow-sm"
            >
              <span className="material-symbols-outlined text-base">two_wheeler</span>
              Book Test Ride
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
