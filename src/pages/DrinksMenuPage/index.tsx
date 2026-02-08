import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ChevronLeft, GlassWater } from 'lucide-react';
import { drinks, DRINK_CATEGORIES } from '../../data/drinksData';

const DrinksMenuPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDrinks = useMemo(() => {
    let result = drinks;

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(drink => drink.category === selectedCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(drink =>
        drink.name.toLowerCase().includes(query) ||
        drink.nameAm.toLowerCase().includes(query) ||
        drink.description.toLowerCase().includes(query)
      );
    }

    return result;
  }, [selectedCategory, searchQuery]);

  const getCategoryIcon = (categoryId: string) => {
    switch(categoryId) {
      case 'soft-drinks': return '🥤';
      case 'juices': return '🧃';
      case 'smoothies': return '🥛';
      case 'coffee': return '☕';
      case 'tea': return '🍵';
      case 'alcoholic': return '🍺';
      default: return '🥤';
    }
  };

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
            <div className="text-xl font-bold mcd-text-gradient">Drinks Menu</div>
            <div className="text-xs text-white/50">መጠጦች</div>
          </div>
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pb-8">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-6"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search drinks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/10 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-white/40 focus:outline-none focus:border-mcd-yellow/50"
          />
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {DRINK_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-mcd-yellow text-mcd-dark font-medium'
                    : 'mcd-glass text-white hover:bg-white/20'
                }`}
              >
                <span>{getCategoryIcon(category.id)}</span>
                <span className="text-sm">{category.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Drinks Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {filteredDrinks.map((drink, index) => (
            <motion.div
              key={drink.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="mcd-card overflow-hidden cursor-pointer group"
              onClick={() => navigate(`/drink/${drink.id}`)}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={drink.image}
                  alt={drink.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {drink.isPopular && (
                    <span className="bg-mcd-yellow text-mcd-dark text-xs font-bold px-2 py-1 rounded-full">
                      ⭐ Popular
                    </span>
                  )}
                  {drink.isNew && (
                    <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      ✨ New
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="absolute bottom-2 right-2">
                  <span className="bg-mcd-red text-white text-sm font-bold px-3 py-1 rounded-full">
                    {drink.sizes.medium.price} ETB
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-3">
                <h3 className="font-bold text-white mb-1 truncate">{drink.name}</h3>
                <p className="text-white/50 text-xs mb-2 truncate">{drink.nameAm}</p>
                <p className="text-white/40 text-xs line-clamp-2">{drink.description}</p>
                
                {/* Calories */}
                <div className="mt-2 flex items-center gap-1 text-xs text-white/40">
                  <GlassWater className="w-3 h-3" />
                  <span>{drink.sizes.medium.calories} cal</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredDrinks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🥤</div>
            <p className="text-white/60">No drinks found</p>
            <p className="text-white/40 text-sm">Try adjusting your search or filter</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DrinksMenuPage;
