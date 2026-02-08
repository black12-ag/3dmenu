import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Import Providers
import { CartProvider } from './context/CartContext';
import { RestaurantProvider } from './context/RestaurantContext';

// Import Components
import Header from './components/Header';
import MobileBottomNav from './components/MobileBottomNav';
import CartButton from './components/CartButton';

// Import Pages
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ItemDetailPage from './pages/ItemDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import QRCodePage from './pages/QRCodePage';
import DrinksMenuPage from './pages/DrinksMenuPage';
import DrinkDetailPage from './pages/DrinkDetailPage';

/**
 * Main App Content Component
 * Handles location-based styling
 */
const AppContent: React.FC = () => {
  const location = useLocation();
  const isItemDetailPage = location.pathname.startsWith('/item/');
  const isDrinkDetailPage = location.pathname.startsWith('/drink/');
  const isDetailPage = isItemDetailPage || isDrinkDetailPage;
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a]">
      <Header />
      {/* Cart Button - Always visible */}
      <CartButton />
      {/* Add padding-top to account for fixed header (64px = h-16) */}
      {/* Add padding-bottom for mobile bottom nav on non-detail pages */}
      <main className={`pt-16 ${isDetailPage ? '' : 'pb-16 md:pb-0'}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/item/:id" element={<ItemDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/qr-code" element={<QRCodePage />} />
          <Route path="/drinks" element={<DrinksMenuPage />} />
          <Route path="/drink/:id" element={<DrinkDetailPage />} />
        </Routes>
      </main>
      <MobileBottomNav />
    </div>
  );
};

/**
 * Main App Component
 * Sets up the router and renders the application.
 */
const App: React.FC = () => {
  return (
    <Router>
      <RestaurantProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </RestaurantProvider>
    </Router>
  );
};

export default App;
