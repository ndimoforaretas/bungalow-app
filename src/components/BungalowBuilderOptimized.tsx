"use client";

import { useState, useCallback, useEffect } from "react";
import type { RoomType, CartItem } from "@/types/bungalow";
import Blueprint from "./Blueprint";
import Sidebar from "./Sidebar";
import Cart from "./Cart";

const CART_STORAGE_KEY = "bungalow-cart";

export default function BungalowBuilder() {
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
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

  const handleRoomSelect = useCallback((room: RoomType) => {
    setSelectedRoom(room);
  }, []);

  const addToCart = useCallback((productId: string, room: RoomType) => {
    setCart((prevCart) => {
      const product = require("@/types/bungalow").products[room].find(
        (p: any) => p.id === productId
      );
      if (product) {
        return [...prevCart, { ...product, room }];
      }
      return prevCart;
    });
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  }, []);

  const handleCheckout = useCallback(() => {
    if (cart.length > 0) {
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      alert(
        `Vielen Dank für Ihre Bestellung!\n\nGesamtbetrag: ${total.toLocaleString(
          "de-DE"
        )} €\n\nSie werden zur Kasse weitergeleitet.`
      );
      setCart([]);
      setSelectedRoom(null);
    }
  }, [cart]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <header className="page-header">
        <h1>🏡 Bungalow Builder</h1>
      </header>

      <div className="page-container">
        <Blueprint
          selectedRoom={selectedRoom}
          onRoomSelect={handleRoomSelect}
        />

        <aside className="sidebar">
          <Sidebar selectedRoom={selectedRoom} onAddToCart={addToCart} />
          <Cart
            items={cart}
            total={total}
            onRemoveItem={removeFromCart}
            onCheckout={handleCheckout}
          />
        </aside>
      </div>
    </>
  );
}
