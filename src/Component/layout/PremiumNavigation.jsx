import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/results', label: 'Results' },
  { path: '/analytics', label: 'Analytics' },
  { path: '/settings', label: 'Settings' }
];

const PremiumNavigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-brandCinnamon-950/80 shadow-lg border-b border-brandCinnamon-800">
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-3 cursor-pointer select-none" onClick={handleLinkClick}>
          <img src="/logos.png" alt="AbyssAI Logo" className="h-8 w-8 object-contain" />
          <span className="text-xl md:text-2xl font-extrabold text-white tracking-wide">
           AbyssAI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-6 lg:space-x-10 text-brandCinnamon-300 font-semibold text-lg">
          {navLinks.map(({ path, label }) => {
            const isActive = location.pathname === path;
            return (
              <li key={label}>
                <Link
                  to={path}
                  onClick={handleLinkClick}
                  className={`relative cursor-pointer transition-colors duration-300 ${
                    isActive
                      ? 'text-brandCinnamon-400 after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-gradient-to-r after:from-brandCinnamon-400 after:to-brandCinnamon-600 after:rounded'
                      : 'hover:text-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brandCinnamon-400 text-brandCinnamon-300 hover:text-white"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <ul className="md:hidden bg-brandCinnamon-950 border-t border-brandCinnamon-800 space-y-2 px-6 py-4 text-brandCinnamon-300 font-semibold text-lg select-none">
          {navLinks.map(({ path, label }) => {
            const isActive = location.pathname === path;
            return (
              <li key={label}>
                <Link
                  to={path}
                  onClick={handleLinkClick}
                  className={`block cursor-pointer rounded-md px-4 py-2 transition-colors duration-300 ${
                    isActive
                      ? 'bg-brandCinnamon-700 text-white'
                      : 'hover:bg-brandCinnamon-800 hover:text-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
};

export default PremiumNavigation;
