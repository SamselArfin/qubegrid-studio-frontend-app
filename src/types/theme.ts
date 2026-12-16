export type FontOption =
  | "Inter"
  | "Poppins"
  | "Montserrat"
  | "DM Sans"
  | "Roboto";

export type PreviewMode = "desktop" | "mobile";

export type SectionKey = "hero" | "featuredProducts" | "footer";

export type EditorTab =
  | "general"
  | "header"
  | "hero"
  | "featuredProducts"
  | "footer";

export interface NavItem {
  id: string;
  label: string;
  url: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  font: FontOption;
}

export interface HeaderSettings {
  logoUrl: string;
  navItems: NavItem[];
  showAnnouncementBar: boolean;
  announcementText: string;
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  productCount: number;
  selectedProductIds: string[];
  customProducts?: Product[];
}

export interface FooterSettings {
  description: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface ThemeConfig {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
  sectionOrder: SectionKey[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
}
