import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  // Hide bottom nav on item detail pages and drink detail pages to not cover the "Call to Order" button
  const isItemDetailPage = location.pathname.startsWith('/item/');
  const isDrinkDetailPage = location.pathname.startsWith('/drink/');

  if (isItemDetailPage || isDrinkDetailPage) {
    return null;
  }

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
    <nav className="md:hidden fixed bottom-0 left-0 right-0 backdrop-blur-md bg-black/80 border-t border-white/10 z-50 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-all duration-200 ${
              isActive(item.path)
                ? 'text-mcd-yellow'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <span className="text-xl mb-0.5">{item.icon}</span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default MobileBottomNav;
