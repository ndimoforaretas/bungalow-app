"use client";

import { memo } from "react";
import type { CartItem } from "@/types/bungalow";

interface CartProps {
  items: CartItem[];
  total: number;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

const Cart = memo(function Cart({
  items,
  total,
  onRemoveItem,
  onCheckout,
}: CartProps) {
  return (
    <div className="cart-section">
      <h3>Warenkorb</h3>
      <div id="cart-items">
        {items.length === 0 ? (
          <p style={{ color: "#999" }}>Warenkorb ist leer</p>
        ) : (
          items.map((item, index) => (
            <div key={`${item.id}-${index}`} className="cart-item">
              <div>
                <div style={{ fontWeight: 600, color: "#096b72" }}>
                  {item.name}
                </div>
                <div style={{ fontSize: "0.9rem", color: "#666" }}>
                  {item.price.toLocaleString("de-DE")} €
                </div>
              </div>
              <button
                onClick={() => onRemoveItem(index)}
                aria-label="Artikel entfernen">
                ×
              </button>
            </div>
          ))
        )}
      </div>
      <div className="cart-total">
        Gesamt: {total.toLocaleString("de-DE")} €
      </div>
      <button
        className="checkout-btn"
        disabled={items.length === 0}
        onClick={onCheckout}
        aria-label="Zur Kasse gehen">
        Zur Kasse
      </button>
    </div>
  );
});

export default Cart;
