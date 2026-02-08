import React, { createContext, useContext, useState, useEffect } from 'react';
import { getRestaurantName, regenerateRestaurantName, defaultRestaurant, type RestaurantName } from '../utils/restaurantNameGenerator';

// Restaurant context type
interface RestaurantContextType {
  restaurant: RestaurantName;
  phoneNumber: string;
  whatsappNumber: string;
  regenerateName: () => void;
}

// Create context with default values
const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

// Restaurant Provider component
export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [restaurant, setRestaurant] = useState<RestaurantName>(defaultRestaurant);
  
  // Contact information
  const phoneNumber = '+251911234567';
  const whatsappNumber = '251911234567';

  // Load restaurant name on mount
  useEffect(() => {
    const name = getRestaurantName();
    setRestaurant(name);
  }, []);

  // Regenerate restaurant name
  const regenerateName = () => {
    const newName = regenerateRestaurantName();
    setRestaurant(newName);
  };

  const value: RestaurantContextType = {
    restaurant,
    phoneNumber,
    whatsappNumber,
    regenerateName,
  };

  return <RestaurantContext.Provider value={value}>{children}</RestaurantContext.Provider>;
};

// Custom hook to use restaurant context
export const useRestaurant = (): RestaurantContextType => {
  const context = useContext(RestaurantContext);
  if (context === undefined) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
};

export default RestaurantContext;
