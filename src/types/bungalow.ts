export interface Product {
  id: string;
  name: string;
  price: number;
  desc: string;
}

export interface CartItem extends Product {
  room: string;
}

export type RoomType =
  | "kitchen"
  | "bedroom1"
  | "bedroom2"
  | "living"
  | "bathroom1"
  | "bathroom2"
  | "office"
  | "closet"
  | "utility"
  | "patio";

export const products: Record<RoomType, Product[]> = {
  kitchen: [
    {
      id: "k1",
      name: "Premium Einbauküche",
      price: 4999,
      desc: "Moderne Küche mit allen Geräten",
    },
    {
      id: "k2",
      name: "Kücheninsel mit Barhockern",
      price: 1299,
      desc: "Stilvolle Insel für 3 Personen",
    },
    {
      id: "k3",
      name: "Kühlschrank Edelstahl",
      price: 899,
      desc: "A+++ Energieeffizienz",
    },
  ],
  bedroom1: [
    {
      id: "b1",
      name: "Kingsize Boxspringbett",
      price: 1899,
      desc: "Luxuriöses Hotelbett mit Topper",
    },
    {
      id: "b2",
      name: "Kleiderschrank XXL",
      price: 799,
      desc: "3-türig mit Spiegelfronten",
    },
    {
      id: "b3",
      name: "Designer Nachttisch Set",
      price: 299,
      desc: "2er Set mit LED-Beleuchtung",
    },
  ],
  bedroom2: [
    {
      id: "g1",
      name: "Doppelbett Massivholz",
      price: 999,
      desc: "Nachhaltig aus Eichenholz",
    },
    {
      id: "g2",
      name: "Kommode Modern",
      price: 399,
      desc: "6 Schubladen, weiß",
    },
    {
      id: "g3",
      name: "Schreibtisch Compact",
      price: 249,
      desc: "Perfekt für Gästezimmer",
    },
  ],
  living: [
    {
      id: "l1",
      name: "Designer Ecksofa",
      price: 2499,
      desc: "Italienisches Leder, 5 Sitzplätze",
    },
    {
      id: "l2",
      name: "Smart TV 65 Zoll",
      price: 1299,
      desc: "4K OLED mit Soundbar",
    },
    {
      id: "l3",
      name: "Couchtisch Marmor",
      price: 449,
      desc: "Rund mit Goldgestell",
    },
  ],
  bathroom1: [
    {
      id: "ba1",
      name: "Freistehende Badewanne",
      price: 1599,
      desc: "Acryl, 180cm",
    },
    {
      id: "ba2",
      name: "Doppelwaschtisch",
      price: 899,
      desc: "Mit Unterschrank",
    },
    {
      id: "ba3",
      name: "Regendusche Set",
      price: 399,
      desc: "Chrom mit Thermostat",
    },
  ],
  bathroom2: [
    { id: "ba4", name: "Walk-in Dusche", price: 1299, desc: "Glas 120x90cm" },
    {
      id: "ba5",
      name: "Waschtisch Floating",
      price: 549,
      desc: "Wandhängend mit LED",
    },
    { id: "ba6", name: "Design Heizkörper", price: 349, desc: "Matt schwarz" },
  ],
  office: [
    {
      id: "o1",
      name: "Ergonomischer Bürostuhl",
      price: 599,
      desc: "Mit Lordosenstütze",
    },
    {
      id: "o2",
      name: "Höhenverstellbarer Schreibtisch",
      price: 799,
      desc: "Elektrisch, 160x80cm",
    },
    {
      id: "o3",
      name: "Bücherregal Modern",
      price: 349,
      desc: "5 Ebenen, Eiche",
    },
  ],
  closet: [
    {
      id: "c1",
      name: "Begehbarer Kleiderschrank",
      price: 1999,
      desc: "Komplettset mit Beleuchtung",
    },
    { id: "c2", name: "Schubladensystem", price: 449, desc: "10 Schubladen" },
    {
      id: "c3",
      name: "LED Schrankbeleuchtung",
      price: 129,
      desc: "Bewegungssensor",
    },
  ],
  utility: [
    { id: "u1", name: "Waschmaschine Premium", price: 799, desc: "9kg, A+++" },
    { id: "u2", name: "Wäschetrockner", price: 699, desc: "Wärmepumpe" },
    { id: "u3", name: "Regal System", price: 199, desc: "Verzinkt, 180cm" },
  ],
  patio: [
    {
      id: "p1",
      name: "Lounge Set Outdoor",
      price: 1499,
      desc: "Rattan, 4-teilig",
    },
    {
      id: "p2",
      name: "Terrassentisch Teak",
      price: 549,
      desc: "Ausziehbar 120-180cm",
    },
    { id: "p3", name: "Sonnenschirm XXL", price: 299, desc: "3m Durchmesser" },
  ],
};

export const roomNames: Record<RoomType, string> = {
  kitchen: "Küche",
  bedroom1: "Master Bedroom",
  bedroom2: "Gästezimmer",
  living: "Wohnzimmer",
  bathroom1: "Badezimmer #2",
  bathroom2: "Badezimmer #1",
  office: "Home Office",
  closet: "Begehbarer Kleiderschrank",
  utility: "Hauswirtschaftsraum",
  patio: "Balkon",
};
