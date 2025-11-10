# Bungalow Builder

Welcome to the Bungalow Builder project! This application allows users to design and customize their own bungalows by selecting various rooms and furniture items. Built with React, NextJS 15, and TypeScript, it showcases modern web development practices.

## 🚀 Running the App

```bash
# Development mode
npm run dev
```

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx          # Updated with better metadata
│   ├── page.tsx            # Simplified entry point
│   └── globals.css         # Optimized styles
├── components/
│   ├── BungalowBuilder.tsx      # Main component (optimized)
│   ├── Blueprint.tsx            # Floor plan component
│   ├── Sidebar.tsx              # Product sidebar
│   ├── ProductCard.tsx          # Individual products
│   ├── Cart.tsx                 # Shopping cart
│   └── ErrorBoundary.tsx        # Error handling
├── hooks/
│   └── useCart.ts               # Cart state management
└── types/
    └── bungalow.ts              # TypeScript types
```

## Perks

## 🔧 Technical Improvements

1. **React.memo** - Prevents unnecessary re-renders
2. **useCallback** - Optimizes event handlers
3. **Custom Hook** - Reusable cart logic
4. **localStorage** - Persistent cart state
5. **Component Splitting** - Better organization
6. **SEO Optimization** - Better search visibility
