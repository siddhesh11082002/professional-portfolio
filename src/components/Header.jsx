import React, { useState } from 'react';

// A helper component for SVG icons.
const FeatherIcon = ({ icon, className = '' }) => {
    const icons = {
      menu: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`feather feather-menu ${className}`}>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      ),
      x: (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`feather feather-x ${className}`}>
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
      ),
    };
    return icons[icon] || null;
};

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    // UPDATED: Navigation links now match all your page sections
    const navLinks = ["Home", "About", "Education", "Experience", "Skills", "Services", "Portfolio", "Contact"];

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    return (
        <header className="bg-black text-white p-6 fixed w-full z-20 top-0 left-0 shadow-lg">
            <div className="container mx-auto flex justify-between items-center">
                <a href="#home" className="text-2xl font-bold tracking-wider hover:text-red-500 transition-colors">ST</a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-6">
                    {navLinks.map((link) => (
                        <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-red-500 transition-colors duration-300 font-medium text-sm">
                            {link.toUpperCase()}
                        </a>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden z-30"
                    onClick={toggleMobileMenu}
                    aria-controls="mobile-menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    {isMobileMenuOpen ? <FeatherIcon icon="x" /> : <FeatherIcon icon="menu" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div id="mobile-menu" className="md:hidden bg-black mt-4 absolute top-full left-0 w-full">
                     {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="block text-center py-3 hover:bg-gray-800 transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.toUpperCase()}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Header;