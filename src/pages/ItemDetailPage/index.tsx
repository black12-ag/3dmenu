import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Minus, Phone, ChevronLeft, ShoppingCart, Check } from 'lucide-react';
import { menuItems } from '../../data/menuData';
import { BurgerBuilder } from '../../components/BurgerBuilder';
import { useCart } from '../../context/CartContext';
import { useRestaurant } from '../../context/RestaurantContext';

const ItemDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { phoneNumber } = useRestaurant();
  const [imageError, setImageError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [showAddedFeedback, setShowAddedFeedback] = useState(false);

  const item = menuItems.find((i) => i.id === id);

  // Check if this is a burger item
  const isBurger = item?.category === 'burger';

  // Get related items for "You May Also Like" section
  const relatedItems = menuItems
    .filter(i => i.category === item?.category && i.id !== id)
    .slice(0, 3);

  // Smooth scroll to top when page loads
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    };

    const timer = setTimeout(scrollToTop, 100);
    return () => clearTimeout(timer);
  }, [id]);

  // Handle add to cart
  const handleAddToCart = () => {
    if (item) {
      addToCart(item, quantity);
      setShowAddedFeedback(true);
      setTimeout(() => setShowAddedFeedback(false), 2000);
    }
  };

  if (!item) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a] flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-4xl mb-2">😕</div>
          <p className="text-white/60">Item not found</p>
          <button 
            onClick={() => navigate(-1)}
            className="text-mcd-yellow mt-2 inline-flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // If it's a burger, show the burger builder
  if (isBurger) {
    return (
      <BurgerBuilder 
        item={item}
        onBack={() => navigate(-1)}
      />
    );
  }

  // Regular item detail page with McDonald's dark theme
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a]">
      {/* Back Button Header */}
      <div className="sticky top-0 z-50 backdrop-blur-md bg-black/20 px-4 py-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <div className="text-2xl">🍽️</div>
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pb-8">
        {/* Item Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative h-64 flex items-center justify-center mb-6"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-mcd-red/20 blur-3xl" />
          </div>
          
          <div className="relative w-56 h-56 rounded-2xl overflow-hidden shadow-2xl">
            {!imageError ? (
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-mcd-dark-100 to-mcd-dark flex items-center justify-center">
                <span className="text-6xl">🍽️</span>
              </div>
            )}
          </div>

          {item.isPopular && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute top-0 right-0 bg-mcd-yellow text-mcd-dark text-sm font-bold px-3 py-1 rounded-full"
            >
              ⭐ Popular
            </motion.span>
          )}
        </motion.div>

        {/* Item Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl font-bold mb-2">
            <span className="mcd-text-gradient">{item.name}</span>
          </h1>
          <p className="text-white/60 text-lg mb-1">{item.nameAm}</p>
          <p className="text-3xl font-bold text-white mt-3">{item.price} ETB</p>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mcd-card p-4 mb-6"
        >
          <p className="text-white/80 leading-relaxed">{item.description}</p>
          <p className="text-white/50 text-sm mt-2">{item.descriptionAm}</p>
        </motion.div>

        {/* Ingredients */}
        {item.ingredients && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h3 className="text-sm text-white/60 mb-3">Ingredients</h3>
            <div className="flex flex-wrap gap-2">
              {item.ingredients.map((ingredient, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-sm"
                >
                  {ingredient}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex gap-2 mb-6"
        >
          {item.isVegetarian && (
            <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
              🌿 Vegetarian
            </span>
          )}
          {item.isSpicy && (
            <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-sm">
              🌶️ Spicy
            </span>
          )}
        </motion.div>

        {/* Quantity Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-12 h-12 rounded-full mcd-glass flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <Minus className="w-5 h-5 text-white" />
          </button>
          <span className="text-2xl font-bold w-12 text-center text-white">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-12 h-12 rounded-full mcd-glass flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <Plus className="w-5 h-5 text-white" />
          </button>
        </motion.div>

        {/* Price Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mcd-card p-5 mb-6"
        >
          <div className="space-y-3">
            <div className="flex justify-between text-white/70">
              <span>Subtotal</span>
              <span>{(item.price * quantity).toFixed(2)} ETB</span>
            </div>
            <div className="flex justify-between text-white/70">
              <span>Tax (15%)</span>
              <span>{(item.price * quantity * 0.15).toFixed(2)} ETB</span>
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="flex justify-between text-xl font-bold">
                <span className="text-white">Total</span>
                <span className="mcd-text-gradient">{(item.price * quantity * 1.15).toFixed(2)} ETB</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className={`w-full flex items-center justify-center gap-3 text-lg font-bold px-8 py-4 rounded-full transition-all duration-300 ${
              showAddedFeedback
                ? 'bg-green-500 text-white'
                : 'bg-gradient-to-r from-mcd-yellow to-yellow-400 text-mcd-dark hover:shadow-lg hover:shadow-mcd-yellow/40'
            }`}
          >
            {showAddedFeedback ? (
              <>
                <Check className="w-5 h-5" />
                <span>Added to Cart!</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
                <span className="bg-black/20 px-3 py-1 rounded-full text-sm">
                  {(item.price * quantity * 1.15).toFixed(0)} ETB
                </span>
              </>
            )}
          </button>

          {/* Call to Order Button */}
          <a
            href={`tel:${phoneNumber}`}
            className="w-full mcd-btn-secondary flex items-center justify-center gap-3 text-lg"
          >
            <Phone className="w-5 h-5" />
            <span>Call to Order</span>
          </a>
          <p className="text-center text-white/40 text-xs">
            Room service will deliver to your room
          </p>
        </motion.div>

        {/* You May Also Like Section */}
        {relatedItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-10"
          >
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="mcd-text-gradient">You May Also Like</span>
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {relatedItems.map((relatedItem) => (
                <Link
                  key={relatedItem.id}
                  to={`/item/${relatedItem.id}`}
                  className="block"
                >
                  <motion.div
                    className="mcd-glass rounded-xl overflow-hidden cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="aspect-square relative">
                      <img
                        src={relatedItem.image}
                        alt={relatedItem.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-2">
                        <p className="text-xs font-medium text-white truncate">{relatedItem.name}</p>
                        <p className="text-xs text-mcd-yellow">{relatedItem.price} ETB</p>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ItemDetailPage;
