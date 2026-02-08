import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Phone, Plus, Minus, Check } from 'lucide-react';
import { getDrinkById, DRINK_CATEGORIES } from '../../data/drinksData';
import { menuItems } from '../../data/menuData';

const DrinkDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [selectedIce, setSelectedIce] = useState<string>('regular-ice');
  const [selectedSugar, setSelectedSugar] = useState<string>('regular-sugar');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [showCallConfirmation, setShowCallConfirmation] = useState(false);

  const drink = getDrinkById(id || '');

  if (!drink) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a] flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-4xl mb-2">🥤</div>
          <p className="text-white/60">Drink not found</p>
          <button 
            onClick={() => navigate(-1)}
            className="text-mcd-yellow mt-2 inline-flex items-center gap-2"
          >
            <ChevronLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const categoryInfo = DRINK_CATEGORIES.find(c => c.id === drink.category);

  // Calculate total price and nutrition
  const { subtotal, tax, total, totalCalories } = useMemo(() => {
    const sizePrice = drink.sizes[selectedSize].price;
    const addOnsPrice = selectedAddOns.reduce((sum, addOnId) => {
      const addOn = drink.addOns.find(a => a.id === addOnId);
      return sum + (addOn?.price || 0);
    }, 0);
    
    const basePrice = sizePrice + addOnsPrice;
    const subtotal = basePrice * quantity;
    const tax = subtotal * 0.15;
    const total = subtotal + tax;

    const sizeCalories = drink.sizes[selectedSize].calories;
    const addOnsCalories = selectedAddOns.reduce((sum, addOnId) => {
      const addOn = drink.addOns.find(a => a.id === addOnId);
      return sum + (addOn?.calories || 0);
    }, 0);
    const totalCalories = (sizeCalories + addOnsCalories) * quantity;

    return { subtotal, tax, total, totalCalories };
  }, [drink, selectedSize, selectedAddOns, quantity]);

  const toggleAddOn = (addOnId: string) => {
    setSelectedAddOns(prev => 
      prev.includes(addOnId) 
        ? prev.filter(id => id !== addOnId)
        : [...prev, addOnId]
    );
  };

  const getSizeLabel = (size: string) => {
    switch(size) {
      case 'small': return 'S';
      case 'medium': return 'M';
      case 'large': return 'L';
      default: return size;
    }
  };

  const getIceLabel = (ice: string) => {
    switch(ice) {
      case 'no-ice': return 'No Ice';
      case 'less-ice': return 'Less';
      case 'regular-ice': return 'Regular';
      case 'extra-ice': return 'Extra';
      default: return ice;
    }
  };

  const getSugarLabel = (sugar: string) => {
    switch(sugar) {
      case 'no-sugar': return 'No Sugar';
      case 'less-sugar': return 'Less';
      case 'regular-sugar': return 'Regular';
      case 'extra-sugar': return 'Extra';
      default: return sugar;
    }
  };

  // Get related drinks
  const relatedDrinks = menuItems
    .filter(item => item.category === 'drinks')
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a]">
      {/* Header */}
      <div className="sticky top-0 z-50 backdrop-blur-md bg-black/40 px-4 py-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <div className="text-sm text-white/60">{categoryInfo?.name}</div>
          </div>
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pb-8">
        {/* Drink Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative h-64 flex items-center justify-center mb-6"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-mcd-red/20 blur-3xl" />
          </div>
          
          <div className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={drink.image} 
              alt={drink.name}
              className="w-full h-full object-cover"
            />
          </div>

          {drink.isPopular && (
            <span className="absolute top-0 right-0 bg-mcd-yellow text-mcd-dark text-sm font-bold px-3 py-1 rounded-full">
              ⭐ Popular
            </span>
          )}
          {drink.isNew && (
            <span className="absolute top-0 right-0 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full">
              ✨ New
            </span>
          )}
        </motion.div>

        {/* Drink Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl font-bold mb-2">
            <span className="mcd-text-gradient">{drink.name}</span>
          </h1>
          <p className="text-white/60 text-lg mb-1">{drink.nameAm}</p>
          <p className="text-white/40 text-sm">{totalCalories} calories</p>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mcd-card p-4 mb-6"
        >
          <p className="text-white/80 leading-relaxed">{drink.description}</p>
          <p className="text-white/50 text-sm mt-2">{drink.descriptionAm}</p>
        </motion.div>

        {/* Size Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <h3 className="text-sm text-white/60 mb-3">Size</h3>
          <div className="flex gap-3">
            {(['small', 'medium', 'large'] as const).map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex-1 py-3 rounded-xl transition-all duration-300 ${
                  selectedSize === size
                    ? 'bg-mcd-yellow text-mcd-dark font-bold'
                    : 'mcd-glass text-white hover:bg-white/20'
                }`}
              >
                <div className="text-lg">{getSizeLabel(size)}</div>
                <div className="text-xs opacity-70">{drink.sizes[size].price} ETB</div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Ice Level */}
        {drink.iceLevels.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mb-6"
          >
            <h3 className="text-sm text-white/60 mb-3">Ice Level</h3>
            <div className="flex flex-wrap gap-2">
              {drink.iceLevels.map((ice) => (
                <button
                  key={ice}
                  onClick={() => setSelectedIce(ice)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    selectedIce === ice
                      ? 'bg-mcd-yellow text-mcd-dark font-medium'
                      : 'mcd-glass text-white hover:bg-white/20'
                  }`}
                >
                  {getIceLabel(ice)}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Sugar Level */}
        {drink.sugarLevels.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <h3 className="text-sm text-white/60 mb-3">Sugar Level</h3>
            <div className="flex flex-wrap gap-2">
              {drink.sugarLevels.map((sugar) => (
                <button
                  key={sugar}
                  onClick={() => setSelectedSugar(sugar)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    selectedSugar === sugar
                      ? 'bg-mcd-yellow text-mcd-dark font-medium'
                      : 'mcd-glass text-white hover:bg-white/20'
                  }`}
                >
                  {getSugarLabel(sugar)}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Add-ons */}
        {drink.addOns.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mb-6"
          >
            <h3 className="text-sm text-white/60 mb-3">Add-ons</h3>
            <div className="space-y-2">
              {drink.addOns.map((addOn) => {
                const isSelected = selectedAddOns.includes(addOn.id);
                return (
                  <button
                    key={addOn.id}
                    onClick={() => toggleAddOn(addOn.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-300 ${
                      isSelected
                        ? 'bg-mcd-yellow/20 border border-mcd-yellow'
                        : 'mcd-glass hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'bg-mcd-yellow border-mcd-yellow' : 'border-white/30'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 text-mcd-dark" />}
                      </div>
                      <span className="text-white">{addOn.name}</span>
                    </div>
                    <span className="text-mcd-yellow">+{addOn.price} ETB</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Quantity Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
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
          transition={{ delay: 0.55 }}
          className="mcd-card p-5 mb-6"
        >
          <div className="space-y-3">
            <div className="flex justify-between text-white/70">
              <span>Subtotal</span>
              <span>{subtotal.toFixed(2)} ETB</span>
            </div>
            <div className="flex justify-between text-white/70">
              <span>Tax (15%)</span>
              <span>{tax.toFixed(2)} ETB</span>
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="flex justify-between text-xl font-bold">
                <span className="text-white">Total</span>
                <span className="mcd-text-gradient">{total.toFixed(2)} ETB</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Order Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={() => setShowCallConfirmation(true)}
            className="w-full mcd-btn-primary flex items-center justify-center gap-3 text-lg"
          >
            <Phone className="w-5 h-5" />
            <span>Call to Order</span>
            <span className="bg-black/20 px-3 py-1 rounded-full text-sm">
              {total.toFixed(0)} ETB
            </span>
          </button>
          <p className="text-center text-white/40 text-xs mt-3">
            Room service will deliver to your room
          </p>
        </motion.div>

        {/* You May Also Like */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-10"
        >
          <h3 className="text-lg font-bold mb-4">
            <span className="mcd-text-gradient">You May Also Like</span>
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {relatedDrinks.map((item) => (
              <motion.div
                key={item.id}
                className="mcd-glass rounded-xl overflow-hidden cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/item/${item.id}`)}
              >
                <div className="aspect-square relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2">
                    <p className="text-xs font-medium text-white truncate">{item.name}</p>
                    <p className="text-xs text-mcd-yellow">{item.price} ETB</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Call Confirmation Modal */}
      {showCallConfirmation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="mcd-card max-w-sm w-full p-6 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-mcd-yellow/20 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-mcd-yellow" />
            </div>
            <h3 className="text-xl font-bold mb-2">Call to Order</h3>
            <p className="text-white/60 mb-6">
              Your order total is <span className="text-mcd-yellow font-bold">{total.toFixed(2)} ETB</span>.
              Call now to place your order for room delivery.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+251911234567"
                className="w-full mcd-btn-primary flex items-center justify-center gap-3"
                onClick={() => setShowCallConfirmation(false)}
              >
                <Phone className="w-5 h-5" />
                <span>Call +251 91 123 4567</span>
              </a>
              <button
                onClick={() => setShowCallConfirmation(false)}
                className="w-full py-3 text-white/60 hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default DrinkDetailPage;
