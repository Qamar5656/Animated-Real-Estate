import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Portfolio', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full top-0 z-50 bg-surface/80 backdrop-blur-xl transition-all duration-300 ${scrolled ? 'shadow-ambient py-4' : 'py-6'}`}
      id="main-nav"
    >
      <div className="flex justify-between items-center w-full px-grid-margin mx-auto max-w-[1600px]">
        <Link to="/" className="text-headline-md font-headline-md font-black tracking-tighter text-primary">
          LUXE ESTATE
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-12 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-label-sm font-label-sm uppercase tracking-widest transition-colors ${
                location.pathname === link.path 
                  ? 'text-primary border-b border-primary pb-1' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden md:inline-block px-8 py-3 bg-primary text-on-primary text-label-sm font-label-sm uppercase tracking-widest hover:scale-[1.02] transition-transform duration-300"
        >
          Contact Us
        </Link>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-primary flex items-center justify-center p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-[24px]">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full bg-surface shadow-ambient transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-[400px] border-t border-surface-muted' : 'max-h-0'}`}>
        <div className="flex flex-col px-grid-margin py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-label-sm font-label-sm uppercase tracking-widest py-2 transition-colors ${
                location.pathname === link.path 
                  ? 'text-primary' 
                  : 'text-text-secondary hover:text-primary'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="w-full mt-4 py-4 bg-primary text-on-primary text-center text-label-sm font-label-sm uppercase tracking-widest"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
