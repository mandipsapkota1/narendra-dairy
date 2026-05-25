export interface Product {
  id: number;
  name: string;
  nameNepali: string;
  price: number;
  unit: string;
  description: string;
  highlight: string;
  emoji: string;
  whatsappText: string;
  inStock: boolean;
  tag?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Fresh Farm Milk",
    nameNepali: "ताजा गाईको दूध",
    price: 120,
    unit: "per litre",
    description: "Straight from our healthy cows every morning. No additives, no preservatives — just pure, creamy milk the way nature intended.",
    highlight: "Daily Morning Delivery",
    emoji: "🥛",
    whatsappText: "Hello! I'd like to order Fresh Farm Milk from Narendra Dairy Farm. Please let me know availability.",
    inStock: true,
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Pure Butter",
    nameNepali: "शुद्ध मक्खन",
    price: 500,
    unit: "per 500g",
    description: "Churned fresh from our own farm milk using traditional methods. Rich, golden, and full of natural flavour.",
    highlight: "100% Natural",
    emoji: "🧈",
    whatsappText: "Hello! I'd like to order Pure Butter from Narendra Dairy Farm. Please let me know availability.",
    inStock: true,
  },
  {
    id: 3,
    name: "Organic Ghee",
    nameNepali: "शुद्ध घिउ",
    price: 1200,
    unit: "per kg",
    description: "Slow-cooked, chemical-free ghee prepared the traditional Nepali way. Aromatic, pure, and perfect for daily cooking.",
    highlight: "Traditional Recipe",
    emoji: "✨",
    whatsappText: "Hello! I'd like to order Organic Ghee from Narendra Dairy Farm. Please let me know availability.",
    inStock: true,
    tag: "Premium",
  },
  {
    id: 4,
    name: "Organic Manure",
    nameNepali: "जैविक मल",
    price: 5000,
    unit: "per tip/load",
    description: "Nutrient-rich buffalo manure — the best natural fertiliser for your fields, gardens, and crops. Chemical-free, farm-direct.",
    highlight: "Natural Fertiliser",
    emoji: "🌱",
    whatsappText: "Hello! I'd like to order Organic Manure (Buffalo Poop) from Narendra Dairy Farm. Please let me know availability.",
    inStock: true,
  },
];
