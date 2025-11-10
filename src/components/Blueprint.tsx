"use client";

import { memo } from "react";
import type { RoomType } from "@/types/bungalow";

interface BlueprintProps {
  selectedRoom: RoomType | null;
  onRoomSelect: (room: RoomType) => void;
}

const Blueprint = memo(function Blueprint({
  selectedRoom,
  onRoomSelect,
}: BlueprintProps) {
  return (
    <div className="blueprint-section">
      <h2>Interaktiver Grundriss - Klicken Sie auf einen Raum</h2>
      <p className="blueprint-description">
        Stellen Sie sich vor, Sie könnten Ihren eigenen Traum-Bungalow nicht nur
        sehen – sondern auch direkt gestalten und einrichten. Mit dem Bungalow
        Builder haben wir genau das möglich gemacht. Diese interaktive Website
        basiert auf dem Grundriss unseres echten Bungalows – liebevoll digital
        nachgebaut und erweitert. <br />
        Jeder Raum ist anklickbar und öffnet eine Auswahl hochwertiger Möbel,
        moderner Geräte und stilvoller Accessoires, die Sie direkt entdecken und
        in den Warenkorb legen können.
        <br />
        Unser Ziel war es, eine Verbindung zwischen Architektur, Design und
        digitalem Einkaufserlebnis zu schaffen.
      </p>
      <div className="main-content">
        <div className="door-hor"></div>

        <div
          className={`utility ${selectedRoom === "utility" ? "selected" : ""}`}
          onClick={() => onRoomSelect("utility")}>
          <div className="door-hor"></div>
          <span className="name">Utility Room</span>
        </div>

        <div
          className={`kitchen ${selectedRoom === "kitchen" ? "selected" : ""}`}
          onClick={() => onRoomSelect("kitchen")}>
          <div className="ref"></div>
          <div className="rug"></div>
          <div className="cabinets">
            <div className="stove"></div>
          </div>
          <div className="sink">
            <div className="sink-tap-1"></div>
            <div className="sink-tap-2"></div>
          </div>
          <div className="island">
            <div className="chair"></div>
          </div>
          <span className="name">Kitchen</span>
        </div>

        <div
          className={`bathroom-2 ${
            selectedRoom === "bathroom2" ? "selected" : ""
          }`}
          onClick={() => onRoomSelect("bathroom2")}>
          <div className="window-hor"></div>
          <div className="door-hor"></div>
          <div className="shower"></div>
          <div className="toilet"></div>
          <div className="vanity"></div>
          <div className="rug"></div>
          <span className="name">Bath #1</span>
        </div>

        <div
          className={`bedroom-2 ${
            selectedRoom === "bedroom2" ? "selected" : ""
          }`}
          onClick={() => onRoomSelect("bedroom2")}>
          <div className="door-ver"></div>
          <div className="window-hor"></div>
          <div className="bed-table"></div>
          <div className="bed">
            <div className="blanket"></div>
            <div className="pillow"></div>
          </div>
          <div className="table"></div>
          <span className="name">Guest Bedroom</span>
        </div>

        <div
          className={`living-room ${
            selectedRoom === "living" ? "selected" : ""
          }`}
          onClick={() => onRoomSelect("living")}>
          <div className="rug"></div>
          <div className="window-ver"></div>
          <div className="sofa"></div>
          <div className="coffee-table"></div>
          <div className="tv-set"></div>
          <span className="name">Living Room</span>
        </div>

        <div
          className={`bedroom-1 ${
            selectedRoom === "bedroom1" ? "selected" : ""
          }`}
          onClick={() => onRoomSelect("bedroom1")}>
          <div className="rug"></div>
          <div className="door-hor"></div>
          <div className="window-hor"></div>
          <div className="bed">
            <div className="blanket"></div>
            <div className="pillow"></div>
            <div className="pillow"></div>
          </div>
          <div className="bed-table"></div>
          <div className="bed-table"></div>
          <span className="name">Master Bedroom</span>
        </div>

        <div
          className={`closet ${selectedRoom === "closet" ? "selected" : ""}`}
          onClick={() => onRoomSelect("closet")}>
          <div className="wall-gap"></div>
          <span className="name">Walk-in Closet</span>
        </div>

        <div
          className={`bathroom-1 ${
            selectedRoom === "bathroom1" ? "selected" : ""
          }`}
          onClick={() => onRoomSelect("bathroom1")}>
          <div className="door-ver"></div>
          <div className="door-ver"></div>
          <div className="window-hor"></div>
          <div className="rug"></div>
          <div className="bathtub"></div>
          <div className="vanity"></div>
          <div className="toilet"></div>
          <span className="name">Bath #2</span>
        </div>

        <div
          className={`office ${selectedRoom === "office" ? "selected" : ""}`}
          onClick={() => onRoomSelect("office")}>
          <div className="door-hor"></div>
          <div className="window-hor"></div>
          <div className="table"></div>
          <span className="name">Home Office</span>
        </div>

        <div
          className={`patio ${selectedRoom === "patio" ? "selected" : ""}`}
          onClick={() => onRoomSelect("patio")}>
          <div className="door-sliding"></div>
          <div className="real-patio">
            <span className="name">Balcony</span>
          </div>
          <div className="patio-table"></div>
          <div className="patio-chair"></div>
          <div className="patio-chair"></div>
        </div>
      </div>
    </div>
  );
});

export default Blueprint;
