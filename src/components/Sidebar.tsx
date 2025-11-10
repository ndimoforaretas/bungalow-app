"use client";

import { memo } from "react";
import {
  products,
  roomNames,
  type RoomType,
  type Product,
} from "@/types/bungalow";
import ProductCard from "./ProductCard";

interface SidebarProps {
  selectedRoom: RoomType | null;
  onAddToCart: (productId: string, room: RoomType) => void;
}

const Sidebar = memo(function Sidebar({
  selectedRoom,
  onAddToCart,
}: SidebarProps) {
  const roomProducts = selectedRoom ? products[selectedRoom] : null;

  return (
    <div className="sidebar">
      <h3>Raumdetails</h3>
      <div id="room-details">
        {!roomProducts ? (
          <div className="info-message">
            Wählen Sie einen Raum im Grundriss aus, um verfügbare Produkte
            anzuzeigen.
          </div>
        ) : (
          <>
            <h4 style={{ color: "#096b72", marginBottom: "1rem" }}>
              {selectedRoom && roomNames[selectedRoom]}
            </h4>
            {roomProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                room={selectedRoom!}
                onAddToCart={onAddToCart}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
});

export default Sidebar;
