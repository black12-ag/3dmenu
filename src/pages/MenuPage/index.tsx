import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { menuItems } from '../../data/menuData';
import { categories } from '../../data/categories';
import { Search, X, ChevronRight, ShoppingCart, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const MenuPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get('category')
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  // Update category from URL params
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [searchParams]);

  // Real-time filtering with debounce effect
  const filteredItems = useMemo(() => {
    setIsSearching(true);
    const filtered = menuItems.filter((item) => {
      const matchesCategory = !selectedCategory || item.category === selectedCategory;
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        item.name.toLowerCase().includes(searchLower) ||
        item.description.toLowerCase().includes(searchLower) ||
        item.nameAm.includes(searchTerm);
      return matchesCategory && matchesSearch;
    });
    
    // Simulate slight delay for search feedback
    setTimeout(() => setIsSearching(false), 150);
    return filtered;
  }, [selectedCategory, searchTerm]);

  const handleCategorySelect = (categoryId: string | null) => {
    // If drinks category is selected, navigate to drinks page
    if (categoryId === 'drinks') {
      navigate('/drinks');
      return;
    }
    setSelectedCategory(categoryId);
    if (categoryId) {
      setSearchParams({ category: categoryId });
    } else {
      setSearchParams({});
    }
  };

  const handleQuickAdd = (e: React.MouseEvent, item: typeof menuItems[0]) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item, 1);
    setAddedItemId(item.id);
    setTimeout(() => setAddedItemId(null), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0a0a] via-[#2d1a1a] to-[#1a0a0a]">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-md bg-black/40 px-4 py-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold text-center mb-4">
            <span className="mcd-text-gradient">Our Menu</span>
          </h1>
          
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search food..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-4 pl-12 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-mcd-yellow/50 transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          
          {/* Search Results Count */}
          {searchTerm && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-sm text-white/50 mt-2"
            >
              Found {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
            </motion.p>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-4">
        <div className="max-w-md mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCategorySelect(null)}
              className={`px-5 py-2.5 rounded-full whitespace-nowrap font-medium transition-all duration-300 ${
                !selectedCategory 
                  ? 'bg-mcd-yellow text-mcd-dark shadow-lg shadow-mcd-yellow/30' 
                  : 'mcd-glass text-white hover:bg-white/20'
              }`}
            >
              All
            </motion.button>
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategorySelect(cat.id)}
                className={`px-5 py-2.5 rounded-full whitespace-nowrap font-medium transition-all duration-300 flex items-center gap-2 ${
                  selectedCategory === cat.id
                    ? 'bg-mcd-yellow text-mcd-dark shadow-lg shadow-mcd-yellow/30'
                    : 'mcd-glass text-white hover:bg-white/20'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="px-4 pb-24">
        <div className="max-w-md mx-auto">
          <AnimatePresence mode="wait">
            {isSearching ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-center py-12"
              >
                <div className="w-8 h-8 border-2 border-mcd-yellow border-t-transparent rounded-full animate-spin" />
              </motion.div>
            ) : filteredItems.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-white/60 text-lg">No items found</p>
                <p className="text-white/40 text-sm mt-1">Try a different search</p>
              </motion.div>
            ) : (
              <motion.div
                key="items"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 gap-4"
              >
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={`/item/${item.id}`}
                      className="block mcd-card overflow-hidden group"
                    >
                      {/* Image */}
                      <div className="relative aspect-square overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                        {/* Overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        
                        {/* Popular badge */}
                        {item.isPopular && (
                          <div className="absolute top-2 right-2 bg-mcd-yellow text-mcd-dark text-xs font-bold px-2 py-1 rounded-full">
                            ⭐
                          </div>
                        )}
                        
                        {/* Veggie badge */}
                        {item.isVegetarian && (
                          <div className="absolute top-2 left-2 bg-green-500/80 text-white text-xs font-bold px-2 py-1 rounded-full">
                            🌿
                          </div>
                        )}
                        
                        {/* Info at bottom */}
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <h3 className="font-bold text-white text-sm mb-0.5 line-clamp-1">
                            {item.name}
                          </h3>
                          <p className="text-white/60 text-xs line-clamp-1">{item.nameAm}</p>
                        </div>
                      </div>
                      
                      {/* Price and action */}
                      <div className="p-3 flex items-center justify-between">
                        <span className="text-mcd-yellow font-bold">{item.price} ETB</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => handleQuickAdd(e, item)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                              addedItemId === item.id
                                ? 'bg-green-500 scale-110'
                                : 'bg-mcd-yellow/20 hover:bg-mcd-yellow group-hover:bg-mcd-yellow'
                            }`}
                            aria-label="Add to cart"
                          >
                            {addedItemId === item.id ? (
                              <Check className="w-4 h-4 text-white" />
                            ) : (
                              <ShoppingCart className="w-4 h-4 text-mcd-yellow group-hover:text-mcd-dark transition-colors" />
                            )}
                          </button>
                          <div className="w-8 h-8 rounded-full bg-mcd-yellow/20 flex items-center justify-center group-hover:bg-mcd-yellow transition-colors">
                            <ChevronRight className="w-4 h-4 text-mcd-yellow group-hover:text-mcd-dark transition-colors" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
