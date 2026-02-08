import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Trash2, Plus, Minus, Phone } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useRestaurant } from '../../context/RestaurantContext';
import { Link } from 'react-router-dom';

const CartButton: React.FC = () => {
  // Use memoized values directly for faster updates
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { phoneNumber, restaurant } = useRestaurant();
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const prevCountRef = useRef(0);

  const taxAmount = cartTotal * 0.15;
  const grandTotal = cartTotal + taxAmount;

  // Animate badge when count changes - optimized with ref
  useEffect(() => {
    if (cartCount !== prevCountRef.current && cartCount > prevCountRef.current) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 200); // Faster animation
      prevCountRef.current = cartCount;
      return () => clearTimeout(timer);
    }
    prevCountRef.current = cartCount;
  }, [cartCount]);

  // Close cart on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      {/* Floating Cart Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-mcd-yellow to-yellow-400 shadow-lg shadow-mcd-yellow/30 flex items-center justify-center group hover:scale-110 transition-transform"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <ShoppingCart className="w-6 h-6 text-mcd-dark" />
        
        {/* Cart count badge */}
        <AnimatePresence>
          {cartCount > 0 && (
            <motion.div
              key={cartCount}
              initial={{ scale: 0, y: 10 }}
              animate={{ 
                scale: isAnimating ? [1, 1.3, 1] : 1, 
                y: 0 
              }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg"
            >
              {cartCount > 99 ? '99+' : cartCount}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />

            {/* Cart Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a] z-50 shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-mcd-yellow/20 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-mcd-yellow" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Your Cart</h2>
                    <p className="text-xs text-white/50">{cartCount} item{cartCount !== 1 ? 's' : ''}</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-4">
                {cartItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="text-6xl mb-4">🛒</div>
                    <h3 className="text-xl font-bold text-white mb-2">Your cart is empty</h3>
                    <p className="text-white/50 mb-6">Add some delicious items to get started!</p>
                    <Link
                      to="/menu"
                      onClick={() => setIsOpen(false)}
                      className="mcd-btn-primary"
                    >
                      Browse Menu
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        className="mcd-card p-3"
                      >
                        <div className="flex gap-3">
                          <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <Link
                              to={`/item/${item.id}`}
                              onClick={() => setIsOpen(false)}
                              className="font-bold text-white hover:text-mcd-yellow transition-colors line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-white/50 line-clamp-1">{item.nameAm}</p>
                            <p className="text-mcd-yellow font-bold mt-1">{item.price} ETB</p>
                            
                            {/* Quantity controls */}
                            <div className="flex items-center gap-3 mt-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                              >
                                <Minus className="w-4 h-4 text-white" />
                              </button>
                              <span className="text-white font-bold w-8 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                              >
                                <Plus className="w-4 h-4 text-white" />
                              </button>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="ml-auto w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center hover:bg-red-500/30 transition-colors"
                              >
                                <Trash2 className="w-4 h-4 text-red-400" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer with totals and checkout */}
              {cartItems.length > 0 && (
                <div className="border-t border-white/10 p-4 space-y-4">
                  {/* Price breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-white/70">
                      <span>Subtotal</span>
                      <span>{cartTotal.toFixed(2)} ETB</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Tax (15%)</span>
                      <span>{taxAmount.toFixed(2)} ETB</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold pt-2 border-t border-white/10">
                      <span className="text-white">Total</span>
                      <span className="mcd-text-gradient">{grandTotal.toFixed(2)} ETB</span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="space-y-2">
                    <a
                      href={`tel:${phoneNumber}`}
                      className="w-full mcd-btn-primary flex items-center justify-center gap-3"
                    >
                      <Phone className="w-5 h-5" />
                      <span>Call to Order</span>
                      <span className="bg-black/20 px-3 py-1 rounded-full text-sm">
                        {grandTotal.toFixed(0)} ETB
                      </span>
                    </a>
                    <button
                      onClick={clearCart}
                      className="w-full py-3 text-white/60 hover:text-white transition-colors text-sm"
                    >
                      Clear Cart
                    </button>
                  </div>

                  <p className="text-center text-white/40 text-xs">
                    {restaurant.name} - Room service available
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default CartButton;
