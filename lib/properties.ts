export type PropertyType = "Apartments" | "Plots" | "Villas";
export type City = "Chennai" | "Coimbatore";

export type Property = {
  id: number;
  title: string;
  type: PropertyType;
  tag: string;
  location: string;
  city: City;
  price: string;
  rate: string;
  bhk: string;
  area: string;
  builder: string;
  img: string;
  gallery: string[];
  featured: boolean;
  status: string;
  desc: string;
  amenities: string[];
  agent: string;
  agentRole: string;
};

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const PROPERTIES: Property[] = [
  {
    id: 1, title: "Casagrand Ventra", type: "Apartments", tag: "Featured",
    location: "Kattupakkam, Chennai", city: "Chennai",
    price: "₹3.20 Cr", rate: "₹7,399/sqft", bhk: "3 & 4 BHK",
    area: "3,913 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80"],
    featured: true, status: "Ready to Move",
    desc: "Premium luxury apartments in Kattupakkam, Chennai. Designed for modern living with spacious layouts, premium fixtures, and world-class amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security", "Children's Play Area", "Multipurpose Hall"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor",
  },
  {
    id: 2, title: "G Square Lavender", type: "Plots", tag: "New",
    location: "Kovilpalayam, Coimbatore", city: "Coimbatore",
    price: "₹31.67 Lac", rate: "₹2,731/sqft", bhk: "Plot",
    area: "1,159 sqft", builder: "G Square Housing",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"],
    featured: false, status: "Under Construction",
    desc: "Premium residential plots in the serene locale of Kovilpalayam, Coimbatore. A perfect investment opportunity for your dream home.",
    amenities: ["Secured Gated", "Road Access", "Power Backup", "Water Supply", "Boundary Wall"],
    agent: "Priya Iyer", agentRole: "Area Specialist",
  },
  {
    id: 3, title: "Casagrand Osaka", type: "Apartments", tag: "Featured",
    location: "Porur, Chennai", city: "Chennai",
    price: "₹1.51 Cr", rate: "₹5,996/sqft", bhk: "3 & 4 BHK",
    area: "2,518 sqft", builder: "Casagrand Builder",
    img: `${BP}/images/properties/casagrand-osaka/facade.jpg`,
    gallery: [
      `${BP}/images/properties/casagrand-osaka/facade.jpg`,
      `${BP}/images/properties/casagrand-osaka/osaka3.jpg`,
      `${BP}/images/properties/casagrand-osaka/osaka8.jpg`,
      `${BP}/images/properties/casagrand-osaka/osaka12.jpg`,
      `${BP}/images/properties/casagrand-osaka/pool.jpg`,
      `${BP}/images/properties/casagrand-osaka/aerial.jpg`,
      `${BP}/images/properties/casagrand-osaka/indoor.jpg`,
      `${BP}/images/properties/casagrand-osaka/banquet.jpg`,
    ],
    featured: true, status: "Ready to Move",
    desc: "Japanese-inspired luxury apartments in Porur, Chennai. Embrace zen-inspired living with refined interiors and premium amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security", "Jogging Track", "Meditation Zone"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor",
  },
  {
    id: 4, title: "G Square Amar Garden", type: "Plots", tag: "New",
    location: "Sulur, Coimbatore", city: "Coimbatore",
    price: "₹37.66 Lac", rate: "₹2,871/sqft", bhk: "Plot",
    area: "1,312 sqft", builder: "G Square Housing",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"],
    featured: false, status: "Under Construction",
    desc: "Discover your dream home at G Square Amar Garden — premium residential plots in Sulur, Coimbatore with excellent connectivity.",
    amenities: ["Secured Gated", "Road Access", "Power Backup", "Water Supply", "Boundary Wall"],
    agent: "Priya Iyer", agentRole: "Area Specialist",
  },
  {
    id: 5, title: "Casagrand Elysium", type: "Apartments", tag: "Offers",
    location: "Manapakkam, Chennai", city: "Chennai",
    price: "₹72 Lac", rate: "₹5,674/sqft", bhk: "2 & 3 BHK",
    area: "1,269 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80"],
    featured: false, status: "Ready to Move",
    desc: "Premium 2 & 3 BHK apartments for sale in Manapakkam, Chennai. Thoughtfully designed spaces with modern amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security", "Children's Play Area"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor",
  },
  {
    id: 6, title: "Casagrand Aquagrove", type: "Apartments", tag: "Featured",
    location: "Madhavaram, Chennai", city: "Chennai",
    price: "₹90 Lac", rate: "₹6,880/sqft", bhk: "2 & 3 BHK",
    area: "1,307 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80"],
    featured: true, status: "Ready to Move",
    desc: "Luxury waterfront apartments in Madhavaram near Puzhal Lake, Chennai. Wake up to serene lake views every morning.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security", "Lake View", "Jogging Track"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor",
  },
  {
    id: 7, title: "Casagrand Zodiac", type: "Apartments", tag: "New",
    location: "Mogappair, Chennai", city: "Chennai",
    price: "₹70 Lac", rate: "₹6,620/sqft", bhk: "2 & 3 BHK",
    area: "1,057 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80"],
    featured: false, status: "Ready to Move",
    desc: "Premium luxury apartments for sale in West Mogappair, Chennai. Spacious layouts with premium finishes.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security"],
    agent: "Priya Iyer", agentRole: "Area Specialist",
  },
  {
    id: 8, title: "Casagrand Mercury", type: "Apartments", tag: "Offers",
    location: "Perambur, Chennai", city: "Chennai",
    price: "₹1.07 Cr", rate: "₹8,991/sqft", bhk: "2 BHK",
    area: "1,190 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=1600&q=80"],
    featured: false, status: "Ready to Move",
    desc: "Premium luxury apartments for sale in Perambur, Chennai. Well-connected location with excellent amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Power Backup", "24/7 Security", "Children's Play Area"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor",
  },
  {
    id: 9, title: "Vestas Dimensions", type: "Apartments", tag: "New",
    location: "Puzhuthivakkam, Chennai", city: "Chennai",
    price: "₹68 Lac", rate: "₹5,270/sqft", bhk: "2 & 3 BHK",
    area: "1,290 sqft", builder: "Vesta Builders",
    img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=1600&q=80"],
    featured: false, status: "Under Construction",
    desc: "Upcoming housing society in Puzhuthivakkam, Chennai. Crafted by Vesta Builders with contemporary design.",
    amenities: ["Swimming Pool", "Gymnasium", "Landscaped Garden", "Power Backup", "24/7 Security", "Multipurpose Hall"],
    agent: "Priya Iyer", agentRole: "Area Specialist",
  },
  {
    id: 10, title: "Skyview Towers", type: "Apartments", tag: "Featured",
    location: "Tambaram, Chennai", city: "Chennai",
    price: "₹1.85 Cr", rate: "₹8,150/sqft", bhk: "3 BHK",
    area: "2,270 sqft", builder: "Skyview Estates",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=1600&q=80"],
    featured: true, status: "Ready to Move",
    desc: "Sky-high luxury residences in Tambaram, Chennai. Panoramic city views with premium interiors and amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Terrace", "Power Backup", "24/7 Security", "Sky Lounge"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor",
  },
  {
    id: 11, title: "Green Valley Villas", type: "Villas", tag: "New",
    location: "Velachery, Chennai", city: "Chennai",
    price: "₹4.50 Cr", rate: "₹9,200/sqft", bhk: "4 BHK",
    area: "4,890 sqft", builder: "Green Valley Developers",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"],
    featured: false, status: "Ready to Move",
    desc: "Spacious independent villas in Velachery, Chennai. Private gardens, premium finishes, and serene surroundings.",
    amenities: ["Private Garden", "Swimming Pool", "Parking", "Power Backup", "24/7 Security", "Pet Friendly"],
    agent: "Priya Iyer", agentRole: "Area Specialist",
  },
  {
    id: 12, title: "Sunrise Plots", type: "Plots", tag: "Offers",
    location: "Oragadam, Chennai", city: "Chennai",
    price: "₹24 Lac", rate: "₹2,000/sqft", bhk: "Plot",
    area: "1,200 sqft", builder: "Sunrise Land Ventures",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80", "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80"],
    featured: false, status: "Approved",
    desc: "Approved residential plots in Oragadam, Chennai. An ideal investment near the industrial corridor with great growth potential.",
    amenities: ["Secured Gated", "Road Access", "Power Backup", "Water Supply", "Boundary Wall"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor",
  },
];

export const CITIES: City[] = ["Chennai", "Coimbatore"];
export const TYPES: PropertyType[] = ["Apartments", "Plots", "Villas"];
export const BEDROOMS = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "Plot"] as const;

/** Price string → comparable number (₹ Cr / ₹ Lac normalised to Cr-equivalents) */
export function priceNum(str: string): number {
  const s = str.replace(/[₹,\s]/g, "").replace("Cr", "").replace("Lac", "");
  let val = parseFloat(s);
  if (str.includes("Cr")) val *= 100;
  if (str.includes("Lac")) val /= 100;
  return val;
}

export function getProperty(id: number): Property | undefined {
  return PROPERTIES.find((p) => p.id === id);
}
