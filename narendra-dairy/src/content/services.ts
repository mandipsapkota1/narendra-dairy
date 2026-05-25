export interface Service {
  id: number;
  title: string;
  description: string;
  highlight: string;
  icon: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: "Fresh Milk Home Delivery",
    description: "Daily farm-fresh milk delivered directly to your doorstep before sunrise. Never miss your morning glass.",
    highlight: "Subscription Available",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h18M3 9l2-6h14l2 6M3 9v10a2 2 0 002 2h14a2 2 0 002-2V9M8 21v-4a4 4 0 018 0v4"/></svg>`,
  },
  {
    id: 2,
    title: "Organic Ghee Production",
    description: "Pure, chemical-free ghee prepared using traditional Nepali methods — slow-cooked to preserve natural aroma and nutrition.",
    highlight: "Wholesale & Retail",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4z"/></svg>`,
  },
  {
    id: 3,
    title: "Dairy Products Range",
    description: "Butter, paneer, curd and other farm-fresh dairy essentials — all made in-house with our own organic milk.",
    highlight: "100% Organic",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>`,
  },
  {
    id: 4,
    title: "Bulk Supply",
    description: "Supplying hotels, restaurants, schools, and local markets with bulk quantities of dairy products. Reliable, consistent, and fresh.",
    highlight: "Special Bulk Discounts",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  },
  {
    id: 5,
    title: "Online Booking",
    description: "Order your dairy products instantly via WhatsApp or our contact form. Confirmation within minutes.",
    highlight: "Fast & Secure",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  },
  {
    id: 6,
    title: "Monthly Subscription Plans",
    description: "Subscribe monthly for uninterrupted daily milk delivery. Flexible plans to match your family or business needs.",
    highlight: "Flexible Plans",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>`,
  },
];
