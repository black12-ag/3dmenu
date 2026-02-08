import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { menuItems } from '../../data/menuData';
import { categories } from '../../data/categories';
import { ChevronRight, Star, Clock, Phone, ShoppingCart, X } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { useCart } from '../../context/CartContext';

const HomePage: React.FC = () => {
  const { restaurant, whatsappNumber } = useRestaurant();
  const { addToCart } = useCart();
  const [showCallModal, setShowCallModal] = useState(false);
  
  // Get popular items for featured section
  const popularItems = menuItems.filter(item => item.isPopular).slice(0, 4);

  const handleQuickAdd = (e: React.MouseEvent, item: typeof menuItems[0]) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item, 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a]">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative px-6 pt-8 pb-12 overflow-hidden"
      >
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-mcd-red/30 rounded-full blur-3xl" />
        
        <div className="relative max-w-md mx-auto text-center">
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="text-7xl mb-4"
          >
            🍔
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-bold mb-3"
          >
            <span className="mcd-text-gradient">{restaurant.name}</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-white/60 mb-2"
          >
            {restaurant.tagline}
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-mcd-yellow text-sm mb-8"
          >
            🍽️ {restaurant.nameAm}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link 
              to="/menu"
              className="inline-flex items-center gap-2 mcd-btn-primary text-lg"
            >
              <span>View Full Menu</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Quick Info Cards */}
      <div className="px-4 mb-8">
        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
          {[
            { icon: <Clock className="w-5 h-5" />, label: 'Open', value: '7AM-11PM' },
            { icon: <Star className="w-5 h-5" />, label: 'Rating', value: '4.8 ⭐' },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="mcd-glass rounded-xl p-3 text-center"
            >
              <div className="text-mcd-yellow mb-1 flex justify-center">{item.icon}</div>
              <div className="text-white font-bold text-sm">{item.value}</div>
              <div className="text-white/50 text-xs">{item.label}</div>
            </motion.div>
          ))}
          {/* Call to Order Card */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            onClick={() => setShowCallModal(true)}
            className="mcd-glass rounded-xl p-3 text-center hover:bg-white/20 transition-all active:scale-95"
          >
            <div className="text-mcd-yellow mb-1 flex justify-center"><Phone className="w-5 h-5" /></div>
            <div className="text-white font-bold text-sm">Order Now</div>
            <div className="text-white/50 text-xs">Call</div>
          </motion.button>
        </div>
      </div>

      {/* Categories Section */}
      <div className="px-4 mb-8">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-mcd-yellow rounded-full" />
            Browse Categories
          </h2>
          
          <div className="grid grid-cols-3 gap-3">
            {categories.slice(0, 6).map((cat, index) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.05 }}
              >
                <Link
                  to={`/menu?category=${cat.id}`}
                  className="block mcd-glass rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300 group"
                >
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <div className="text-sm font-medium text-white">{cat.name}</div>
                  <div className="text-xs text-white/50">{cat.nameAm}</div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Items Section */}
      <div className="px-4 pb-8">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-mcd-yellow rounded-full" />
            Popular Items
          </h2>
          
          <div className="space-y-3">
            {popularItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <Link
                  to={`/item/${item.id}`}
                  className="block mcd-card p-3 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="font-bold text-white text-lg">{item.name}</h3>
                      <p className="text-sm text-white/50 line-clamp-1">{item.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-mcd-yellow font-bold">{item.price} ETB</span>
                        {item.isPopular && (
                          <span className="text-xs bg-mcd-yellow/20 text-mcd-yellow px-2 py-0.5 rounded-full">
                            ⭐ Popular
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2">
                      <button
                        onClick={(e) => handleQuickAdd(e, item)}
                        className="w-10 h-10 rounded-full bg-mcd-yellow/20 flex items-center justify-center hover:bg-mcd-yellow hover:text-mcd-dark transition-all group/btn"
                        aria-label="Add to cart"
                      >
                        <ShoppingCart className="w-5 h-5 text-mcd-yellow group-hover/btn:text-mcd-dark" />
                      </button>
                      <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-mcd-yellow transition-colors" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="px-4 pb-24">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="mcd-card p-6 text-center"
          >
            <div className="text-4xl mb-3">📱</div>
            <h3 className="text-xl font-bold text-white mb-2">Order on WhatsApp</h3>
            <p className="text-white/60 mb-4">Fast and easy ordering via WhatsApp</p>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-full transition-colors"
            >
              <span>💬</span>
              <span>Chat Now</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Call to Order Modal */}
      <AnimatePresence>
        {showCallModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowCallModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="mcd-card max-w-sm w-full p-6 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowCallModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-6xl mb-4">📞</div>
              <h3 className="text-xl font-bold text-white mb-2">Call to Order</h3>
              <p className="text-white/60 mb-6">Room service is ready to take your order</p>

              <div className="bg-white/10 rounded-xl p-4 mb-6">
                <p className="text-sm text-white/50 mb-1">Call us at</p>
                <p className="text-2xl font-bold text-mcd-yellow">+251 91 234 5678</p>
              </div>

              <a
                href="tel:+251912345678"
                className="mcd-btn-primary w-full inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HomePage;
