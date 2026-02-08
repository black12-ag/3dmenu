# 🍽️ 3D Restaurant Menu

[![Netlify Status](https://api.netlify.com/api/v1/badges/fd0d57c3-9f27-4009-9bfa-073e8db42b58/deploy-status)](https://app.netlify.com/sites/restaurant-menu-3d-builder/deploys)

**Developer**: [@black12-ag](https://github.com/black12-ag)  
**GitHub Repository**: [https://github.com/black12-ag/3dmenu](https://github.com/black12-ag/3dmenu)  
**Live Site**: [https://restaurant-menu-3d-builder.netlify.app](https://restaurant-menu-3d-builder.netlify.app)

A modern, mobile-first digital restaurant menu with persistent cart system, dynamic restaurant branding, and interactive 3D burger builder. Features bilingual (English/Amharic) interface and QR code integration for contactless ordering.

---

## 📱 Scan QR Code to View Live Site

<p align="center">
  <img src="live-site-qr.png" alt="Live Site QR Code" width="200" />
</p>

**Live URL:** [https://restaurant-menu-3d-builder.netlify.app](https://restaurant-menu-3d-builder.netlify.app)

---

## ✨ New Features

### 🛒 Persistent Cart System

- **localStorage Integration** - Cart items persist across browser sessions
- **Real-time Item Count Badge** - Animated badge shows cart count
- **Sliding Cart Panel** - Smooth animated cart drawer
- **Quantity Management** - Add, remove, and update quantities
- **Total Price Calculation** - Automatic subtotal, tax, and total

### 🏨 Dynamic Restaurant Branding

- **Restaurant Name Generator** - Creates unique, context-appropriate establishment names
- **Consistent Branding** - Dynamic name displayed throughout UI
- **Bilingual Support** - English and Amharic (አማርኛ) names

### 📞 Call-to-Order Flow

- **Phone Dialer Integration** - Opens phone dialer with restaurant number
- **Custom Burger Orders** - Full customization with call-to-order

### 🔗 "You May Also Like" Section

- **Working Navigation** - Click items to view details
- **Related Items** - Smart recommendations based on category

---

## 🎯 Core Features

- 🍔 **Interactive 3D Burger Builder** - Build your burger with animated layers
- 🛒 **Add to Cart** - Quick-add buttons on all menu items
- 🍲 **Ethiopian Dishes** - Sarma, Injera, Tibs, Kitfo, Shiro, Gomen
- 🍗 **Chicken Menu** - Grilled, Fried, Wings, Tikka
- 📱 **Mobile First** - Optimized for phone users
- 🌍 **Bilingual** - English and Amharic (አማርኛ)
- ⚡ **Fast Loading** - Optimized for mobile networks
- 🎨 **Beautiful Animations** - Smooth transitions throughout

---

## 🏗️ Architecture

```mermaid
graph TD
    A[User] --> B[React App]
    B --> C[CartContext - localStorage]
    B --> D[RestaurantContext - Dynamic Name]

    B --> E[Home Page]
    B --> F[Menu Page]
    B --> G[Item Detail Page]
    B --> H[Contact Page]

    G --> I[Burger Builder]
    I --> J[3D Animation]
    I --> K[Ingredient Toggle]
    I --> L[Price Calculator]

    C --> M[Add to Cart]
    C --> N[Remove from Cart]
    C --> O[Update Quantity]
    C --> P[Persist to localStorage]

    B --> Q[Netlify Functions]
    Q --> R[Create Order]
```

---

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/black12-ag/3dmenu.git
cd 3dmenu

# Install
npm install

# Run Dev Server
npm run dev

# Build for Production
npm run build
```

---

## 🛠️ Tech Stack

| Tech          | Use                 |
| ------------- | ------------------- |
| React 18      | UI Framework        |
| TypeScript    | Type Safety         |
| Vite          | Build Tool          |
| Tailwind CSS  | Styling             |
| Framer Motion | Animations          |
| localStorage  | Cart Persistence    |
| Netlify       | Hosting & Functions |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── BurgerBuilder/     # Interactive 3D burger builder
│   ├── CartButton/        # Floating cart with sliding panel
│   └── Header/            # Dynamic restaurant branding
├── context/
│   ├── CartContext.tsx    # Cart state + localStorage
│   └── RestaurantContext  # Dynamic restaurant info
├── pages/
│   ├── HomePage/          # Hero + Popular Items
│   ├── MenuPage/          # All menu with Add to Cart
│   ├── ItemDetailPage/    # Detail + You May Like
│   └── ContactPage/
├── utils/
│   └── restaurantNameGenerator.ts  # Dynamic naming
├── data/
│   ├── menuData.ts        # 50+ menu items
│   └── categories.ts      # 9 categories
└── services/
    └── orderService.ts    # Order handling
```

---

## 🍔 Burger Builder

Customize your burger with:

- 🍗 **Patty Selection** - Grilled Chicken, Beef, Fish, Veggie
- 🥬 **Add Ingredients** - Lettuce, Tomato, Cheese, Onion, Pickles, Bacon
- ⚡ **Real-time Nutrition** - Calories, Protein, Fat, Carbs
- 💰 **Dynamic Pricing** - Price updates as you customize
- 🛒 **Add to Cart** - Save custom burgers

---

## 📝 Menu Categories

| Category  | Items                                               |
| --------- | --------------------------------------------------- |
| Ethiopian | Sarma, Doro Wat, Key Wat, Tibs, Kitfo, Shiro, Gomen |
| Chicken   | Grilled, Crispy, Wings, Tikka, Alfredo              |
| Burgers   | Classic, Cheese, Chicken, Bacon, Veggie             |
| Pizza     | Margherita, Pepperoni, Hawaiian, Meat Lovers        |
| + More    | Pasta, Salads, Sandwiches, Cakes, Ice Cream, Drinks |

---

## 🔄 Deployment

**Continuous Deployment** - Auto-deploys to Netlify on every push to `main` branch.

### Deploy Manually

```bash
npm run build
npx netlify-cli deploy --prod --dir=dist
```

---

## 📱 QR Codes

### Live Site QR

<img src="live-site-qr.png" alt="Live Site QR" width="150" />

### Menu QR (for tables)

<img src="menu-qr-code.png" alt="Menu QR Code" width="150" />

---

## 📄 License

MIT License - Feel free to use and modify!

---

Made with ❤️ by [Black12](https://github.com/black12-ag)
