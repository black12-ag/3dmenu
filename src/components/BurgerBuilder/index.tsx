import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Phone, RotateCw, Plus, Minus, ShoppingCart, Check } from 'lucide-react';
import { menuItems } from '../../data/menuData';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useRestaurant } from '../../context/RestaurantContext';
import type { MenuItem } from '../../types/menu';

// Ingredient types with nutrition data
interface Ingredient {
  id: string;
  name: string;
  nameAm: string;
  price: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  image: string;
}

// Patty types with images
const PATTY_TYPES: Ingredient[] = [
  {
    id: 'grilled-chicken',
    name: 'Grilled Chicken',
    nameAm: 'የተጠበሰ ዶሮ',
    price: 180,
    calories: 180,
    protein: 28,
    fat: 6,
    carbs: 0,
    image: '/images/burger-2.jpg',
  },
  {
    id: 'beef',
    name: 'Beef Patty',
    nameAm: 'የበሬ ስጋ',
    price: 220,
    calories: 250,
    protein: 26,
    fat: 18,
    carbs: 0,
    image: '/images/burger-1.jpg',
  },
  {
    id: 'fish',
    name: 'Fish Fillet',
    nameAm: 'የዓሳ ፍሬ',
    price: 200,
    calories: 160,
    protein: 20,
    fat: 8,
    carbs: 5,
    image: '/images/burger-3.jpg',
  },
  {
    id: 'veggie',
    name: 'Veggie Patty',
    nameAm: 'የአትክልት',
    price: 150,
    calories: 120,
    protein: 12,
    fat: 4,
    carbs: 15,
    image: '/images/burger-4.jpg',
  },
];

// Optional ingredients
const OPTIONAL_INGREDIENTS: Ingredient[] = [
  {
    id: 'lettuce',
    name: 'Lettuce',
    nameAm: 'ሌጉም',
    price: 15,
    calories: 5,
    protein: 0.5,
    fat: 0,
    carbs: 1,
    image: '/images/salad-1.jpg',
  },
  {
    id: 'tomato',
    name: 'Tomato',
    nameAm: 'ቲማቲም',
    price: 10,
    calories: 10,
    protein: 0.5,
    fat: 0,
    carbs: 2,
    image: '/images/salad-2.jpg',
  },
  {
    id: 'onion',
    name: 'Onion',
    nameAm: 'ሽንኩርት',
    price: 8,
    calories: 8,
    protein: 0.2,
    fat: 0,
    carbs: 2,
    image: '/images/salad-3.jpg',
  },
  {
    id: 'pickles',
    name: 'Pickles',
    nameAm: 'ፒክልስ',
    price: 12,
    calories: 5,
    protein: 0,
    fat: 0,
    carbs: 1,
    image: '/images/salad-4.jpg',
  },
  {
    id: 'cheese',
    name: 'Cheese',
    nameAm: 'አይብ',
    price: 25,
    calories: 80,
    protein: 5,
    fat: 6,
    carbs: 1,
    image: '/images/burger-5.jpg',
  },
  {
    id: 'bacon',
    name: 'Bacon',
    nameAm: 'ቤከን',
    price: 45,
    calories: 120,
    protein: 8,
    fat: 10,
    carbs: 0,
    image: '/images/burger-2.jpg',
  },
];

interface BurgerBuilderProps {
  item?: MenuItem;
  onBack?: () => void;
}

export const BurgerBuilder: React.FC<BurgerBuilderProps> = ({ item, onBack }) => {
  const { addToCart } = useCart();
  const { phoneNumber, restaurant } = useRestaurant();
  
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([
    'lettuce', 'tomato', 'cheese'
  ]);
  const [selectedPatty, setSelectedPatty] = useState<Ingredient>(PATTY_TYPES[1]);
  const [quantity, setQuantity] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [showCallConfirmation, setShowCallConfirmation] = useState(false);
  const [showAddedFeedback, setShowAddedFeedback] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate total nutrition and price
  const { subtotal, tax, total, totalNutrition } = useMemo(() => {
    let price = selectedPatty.price;
    let calories = selectedPatty.calories;
    let protein = selectedPatty.protein;
    let fat = selectedPatty.fat;
    let carbs = selectedPatty.carbs;

    // Add bun costs (fixed)
    price += 65;
    calories += 180;
    protein += 8;
    fat += 4;
    carbs += 44;

    selectedIngredients.forEach((id) => {
      const ingredient = OPTIONAL_INGREDIENTS.find((i) => i.id === id);
      if (ingredient) {
        price += ingredient.price;
        calories += ingredient.calories;
        protein += ingredient.protein;
        fat += ingredient.fat;
        carbs += ingredient.carbs;
      }
    });

    const subtotal = price * quantity;
    const tax = subtotal * 0.15;
    const total = subtotal + tax;

    return {
      subtotal,
      tax,
      total,
      totalNutrition: { 
        calories: Math.round(calories * quantity), 
        protein: (protein * quantity).toFixed(1), 
        fat: (fat * quantity).toFixed(1), 
        carbs: (carbs * quantity).toFixed(1) 
      },
    };
  }, [selectedIngredients, selectedPatty, quantity]);

  const toggleIngredient = (id: string) => {
    setSelectedIngredients((prev) => {
      if (prev.includes(id)) {
        return prev.filter((i) => i !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handlePattyChange = (patty: Ingredient) => {
    setSelectedPatty(patty);
  };

  const handleCallOrder = () => {
    setShowCallConfirmation(true);
  };

  const handleAddToCart = () => {
    if (item) {
      // Add the custom burger to cart with customizations
      const customizations = [
        `Patty: ${selectedPatty.name}`,
        ...selectedIngredients.map(id => {
          const ing = OPTIONAL_INGREDIENTS.find(i => i.id === id);
          return ing ? ing.name : '';
        }).filter(Boolean)
      ];
      
      // Create a custom item with the calculated price
      const customBurger: MenuItem = {
        ...item,
        name: `Custom ${item.name}`,
        price: subtotal / quantity, // Price per burger
      };
      
      addToCart(customBurger, quantity, customizations);
      setShowAddedFeedback(true);
      setTimeout(() => setShowAddedFeedback(false), 2000);
    }
  };

  // Get related items for "You May Also Like"
  const relatedItems = useMemo(() => {
    return menuItems
      .filter(menuItem => menuItem.category === 'burger' || menuItem.category === 'drinks')
      .filter(menuItem => menuItem.id !== item?.id)
      .slice(0, 3);
  }, [item]);

  // Handle drag for 3D rotation
  const handleDrag = (_event: unknown, info: { offset: { x: number } }) => {
    setRotation(info.offset.x * 0.2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a] text-white overflow-x-hidden">
      {/* Header */}
      <div className="sticky top-0 z-50 backdrop-blur-md bg-black/40 px-4 py-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <div className="text-xl font-bold mcd-text-gradient">Build Your Burger</div>
            <div className="text-xs text-white/50">በርገር ያብጁ</div>
          </div>
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pb-8">
        {/* 3D Rotatable Burger Display */}
        <motion.div
          className="relative h-[320px] flex items-center justify-center mb-6"
          ref={containerRef}
        >
          {/* Background glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 rounded-full bg-mcd-red/20 blur-3xl" />
          </div>

          {/* 3D Burger Container */}
          <motion.div
            className="relative w-64 h-64 cursor-grab active:cursor-grabbing"
            style={{ 
              perspective: '1000px',
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDrag={handleDrag}
            whileTap={{ scale: 0.95 }}
            animate={{ rotateY: rotation }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Main Burger Image */}
            <motion.div
              className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'translateZ(20px)',
              }}
            >
              <img
                src={selectedPatty.image}
                alt="Burger"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </motion.div>

            {/* Ingredient indicators floating around */}
            {selectedIngredients.map((id, index) => {
              const ingredient = OPTIONAL_INGREDIENTS.find(i => i.id === id);
              if (!ingredient) return null;
              const angle = (index * 60) - 30;
              return (
                <motion.div
                  key={id}
                  className="absolute w-12 h-12 rounded-full overflow-hidden border-2 border-mcd-yellow shadow-lg"
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(80px) translateX(100px)`,
                    transformStyle: 'preserve-3d',
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                >
                  <img src={ingredient.image} alt={ingredient.name} className="w-full h-full object-cover" />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Rotation hint */}
          <div className="absolute bottom-0 left-0 right-0 text-center">
            <p className="text-white/40 text-xs flex items-center justify-center gap-2">
              <RotateCw className="w-3 h-3" />
              Swipe to rotate
            </p>
          </div>
        </motion.div>

        {/* Dynamic Nutrition Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-4 gap-3 mb-6"
        >
          {[
            { label: 'Calories', value: totalNutrition.calories, unit: '' },
            { label: 'Protein', value: totalNutrition.protein, unit: 'g' },
            { label: 'Fat', value: totalNutrition.fat, unit: 'g' },
            { label: 'Carbs', value: totalNutrition.carbs, unit: 'g' },
          ].map((nutritionItem) => (
            <div key={nutritionItem.label} className="text-center mcd-glass rounded-xl p-3">
              <div className="text-lg font-bold text-white">{nutritionItem.value}{nutritionItem.unit}</div>
              <div className="text-xs text-white/50">{nutritionItem.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Patty Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <h3 className="text-sm text-white/60 mb-3">Choose Your Patty</h3>
          <div className="grid grid-cols-4 gap-3">
            {PATTY_TYPES.map((patty) => (
              <button
                key={patty.id}
                onClick={() => handlePattyChange(patty)}
                className={`relative aspect-square rounded-xl overflow-hidden transition-all duration-300 ${
                  selectedPatty.id === patty.id
                    ? 'mcd-glass-selected scale-105 ring-2 ring-mcd-yellow'
                    : 'mcd-glass hover:bg-white/20'
                }`}
              >
                <img
                  src={patty.image}
                  alt={patty.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
                  <span className="text-2xl mb-1">
                    {patty.id === 'grilled-chicken' && '🍗'}
                    {patty.id === 'beef' && '🥩'}
                    {patty.id === 'fish' && '🐟'}
                    {patty.id === 'veggie' && '🌱'}
                  </span>
                  <span className="text-[9px] text-white/90 text-center leading-tight px-1">
                    {patty.nameAm}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Ingredient Toggles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h3 className="text-sm text-white/60 mb-3">Add Ingredients</h3>
          <div className="flex flex-wrap gap-2">
            {OPTIONAL_INGREDIENTS.map((ingredient) => {
              const isSelected = selectedIngredients.includes(ingredient.id);
              return (
                <button
                  key={ingredient.id}
                  onClick={() => toggleIngredient(ingredient.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    isSelected
                      ? 'bg-mcd-yellow text-mcd-dark'
                      : 'mcd-glass text-white hover:bg-white/20'
                  }`}
                >
                  {isSelected ? (
                    <span className="w-4 h-4 rounded-full bg-mcd-dark/20 flex items-center justify-center text-xs">✓</span>
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  <span>{ingredient.name}</span>
                  <span className="text-xs opacity-70">+{ingredient.price}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Quantity Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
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

        {/* Price Summary - Clean Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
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
                  {total.toFixed(0)} ETB
                </span>
              </>
            )}
          </button>

          {/* Call to Order Button */}
          <button
            onClick={handleCallOrder}
            className="w-full mcd-btn-secondary flex items-center justify-center gap-3 text-lg"
          >
            <Phone className="w-5 h-5" />
            <span>Call to Order</span>
          </button>
          <p className="text-center text-white/40 text-xs mt-3">
            Room service will deliver to your room
          </p>
        </motion.div>

        {/* You May Also Like Section */}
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
      </div>

      {/* Call Confirmation Modal */}
      <AnimatePresence>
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
                  href={`tel:${phoneNumber}`}
                  className="w-full mcd-btn-primary flex items-center justify-center gap-3"
                  onClick={() => setShowCallConfirmation(false)}
                >
                  <Phone className="w-5 h-5" />
                  <span>Call {phoneNumber}</span>
                </a>
                <button
                  onClick={() => setShowCallConfirmation(false)}
                  className="w-full py-3 text-white/60 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
              <p className="text-white/40 text-xs mt-4">{restaurant.name}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BurgerBuilder;
