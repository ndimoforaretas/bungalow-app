"use client";

import { useState, useCallback, useEffect } from "react";
import { products, type RoomType, type CartItem } from "@/types/bungalow";

const CART_STORAGE_KEY = "bungalow-cart";

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error);
      }
    }
    setIsHydrated(true);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }
  }, [cart, isHydrated]);

  const addToCart = useCallback((productId: string, room: RoomType) => {
    setCart((prevCart) => {
      const product = products[room].find((p) => p.id === productId);
      if (product) {
        return [...prevCart, { ...product, room }];
      }
      return prevCart;
    });
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const itemCount = cart.length;

  return {
    cart,
    total,
    itemCount,
    addToCart,
    removeFromCart,
    clearCart,
    isHydrated,
  };
}
