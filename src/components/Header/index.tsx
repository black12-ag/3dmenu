import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

const Header: React.FC = () => {
  const location = useLocation();
  const { restaurant } = useRestaurant();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: '/', label: 'Home', labelAm: 'ዋና', icon: '🏠' },
    { path: '/menu', label: 'Menu', labelAm: 'ምናሌ', icon: '🍽️' },
    { path: '/drinks', label: 'Drinks', labelAm: 'መጠጦች', icon: '🥤' },
    { path: '/contact', label: 'Contact', labelAm: 'አግኙን', icon: '📞' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-md bg-black/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-md mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl">🍔</span>
            <div className="hidden sm:block">
              <span className="text-white font-bold text-lg block leading-tight">
                {restaurant.name}
              </span>
              <span className="text-mcd-yellow text-xs block leading-tight">
                {restaurant.nameAm}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-mcd-yellow text-mcd-dark'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? 'max-h-48 pb-4' : 'max-h-0'
          }`}
        >
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-3 ${
                  isActive(item.path)
                    ? 'bg-mcd-yellow text-mcd-dark'
                    : 'text-white bg-white/10 hover:bg-white/20'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <div>
                  <div className="font-bold">{item.label}</div>
                  <div className="text-xs opacity-70">{item.labelAm}</div>
                </div>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
