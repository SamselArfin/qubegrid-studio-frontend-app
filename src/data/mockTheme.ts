import { Product, ThemeConfig } from "@/types/theme";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Minimalist Wireless Headphones",
    price: 129.99,
    category: "Audio",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
  },
  {
    id: "prod-2",
    name: "Smart Fitness Watch",
    price: 199.0,
    category: "Wearables",
    imageUrl:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
  },
  {
    id: "prod-3",
    name: "Classic Leather Backpack",
    price: 89.5,
    category: "Accessories",
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
  },
  {
    id: "prod-4",
    name: "Ceramic Pour-Over Coffee Set",
    price: 54.0,
    category: "Home",
    imageUrl:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80",
  },
  {
    id: "prod-5",
    name: "Mechanical Studio Keyboard",
    price: 149.0,
    category: "Tech",
    imageUrl:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
  },
  {
    id: "prod-6",
    name: "Polarized Aviator Sunglasses",
    price: 75.0,
    category: "Accessories",
    imageUrl:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
  },
];

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  general: {
    storeName: "QubeGrid Store",
    primaryColor: "#1677FF",
    secondaryColor: "#EA7300",
    font: "Poppins",
  },
  header: {
    logoUrl: "",
    showAnnouncementBar: true,
    announcementText: "Free shipping on orders over $50!",
    navItems: [
      { id: "nav-1", label: "Home", url: "#" },
      { id: "nav-2", label: "Shop", url: "#products" },
      { id: "nav-3", label: "About", url: "#about" },
      { id: "nav-4", label: "Contact", url: "#footer" },
    ],
  },
  hero: {
    enabled: true,
    heading: "Elevate Your Everyday Style",
    subheading:
      "Discover curated essentials designed for modern living and lasting quality.",
    backgroundImageUrl:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
    buttonText: "Shop Now",
    buttonUrl: "#products",
  },
  featuredProducts: {
    enabled: true,
    heading: "Featured Products",
    productCount: 4,
    selectedProductIds: ["prod-1", "prod-2", "prod-3", "prod-4"],
  },
  footer: {
    description:
      "Curated modern goods crafted with care. Quality products delivered to your door.",
    socialLinks: [
      { id: "soc-1", platform: "Instagram", url: "https://instagram.com" },
      { id: "soc-2", platform: "Twitter", url: "https://twitter.com" },
      { id: "soc-3", platform: "Facebook", url: "https://facebook.com" },
    ],
    copyrightText: "© 2026 QubeGrid Store. All rights reserved.",
  },
  sectionOrder: ["hero", "featuredProducts", "footer"],
};
