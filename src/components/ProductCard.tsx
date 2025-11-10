"use client";

import { memo } from "react";
import type { Product, RoomType } from "@/types/bungalow";

interface ProductCardProps {
  product: Product;
  room: RoomType;
  onAddToCart: (productId: string, room: RoomType) => void;
}

const ProductCard = memo(function ProductCard({
  product,
  room,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="product-card">
      <h4>{product.name}</h4>
      <p style={{ color: "#666", fontSize: "0.9rem" }}>{product.desc}</p>
      <div className="price">{product.price.toLocaleString("de-DE")} €</div>
      <button onClick={() => onAddToCart(product.id, room)}>
        In den Warenkorb
      </button>
    </div>
  );
});

export default ProductCard;
