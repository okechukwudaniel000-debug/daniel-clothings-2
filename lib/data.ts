export const morphingPhrases = [
  "Fashion Crafted For Confidence",
  "Premium Styles For Every Occasion",
  "Elegance Woven Into Every Detail",
  "Modern Fashion Meets Tradition",
  "Dress With Confidence",
  "Luxury That Speaks For You",
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const storySections = [
  {
    eyebrow: "Chapter One",
    title: "Our Journey",
    copy: "Daniel Clothings began as a single tailoring bench and a conviction that Nigerian craftsmanship deserved a global stage. Every stitch since has carried that promise forward — from first measurements to finished silhouette.",
    pattern: "journey",
  },
  {
    eyebrow: "Chapter Two",
    title: "Inspired By Nigerian Culture",
    copy: "Ankara prints, Agbada drapes, and Senator tailoring are not references — they are our vocabulary. We translate heritage textiles into garments built for boardrooms, weddings, and everywhere confidence is required.",
    pattern: "heritage",
  },
  {
    eyebrow: "Chapter Three",
    title: "Modern Corporate Excellence",
    copy: "Clean lines, precise tailoring, and fabrics chosen for how they move in a room. Our corporate edit is designed for the executive who leads meetings and sets trends in the same breath.",
    pattern: "corporate",
  },
  {
    eyebrow: "Chapter Four",
    title: "Designed For Confidence",
    copy: "A Daniel Clothings piece is finished only when it changes how you stand in it. That is the brief behind every collection: garments engineered to be worn with certainty.",
    pattern: "confidence",
  },
];

export type Collection = {
  id: string;
  name: string;
  description: string;
  pattern: "ankara" | "agbada" | "senator" | "corporate" | "luxury" | "casual";
};

export const collections: Collection[] = [
  {
    id: "ankara",
    name: "Ankara Collection",
    description: "Bold wax-print silhouettes cut for modern occasions.",
    pattern: "ankara",
  },
  {
    id: "agbada",
    name: "Agbada Collection",
    description: "Flowing, regal layers for ceremonies and statement entrances.",
    pattern: "agbada",
  },
  {
    id: "senator",
    name: "Senator Collection",
    description: "Sharp, structured native wear for the modern gentleman.",
    pattern: "senator",
  },
  {
    id: "corporate",
    name: "Corporate Collection",
    description: "Tailored suiting engineered for presence in any boardroom.",
    pattern: "corporate",
  },
  {
    id: "luxury-women",
    name: "Women's Luxury Collection",
    description: "Refined silhouettes that move between elegance and edge.",
    pattern: "luxury",
  },
  {
    id: "casual",
    name: "Casual Collection",
    description: "Everyday essentials finished with quiet, premium detail.",
    pattern: "casual",
  },
];

export const features = [
  {
    title: "Premium Fabrics",
    description: "Sourced for drape, durability, and a feel you notice immediately.",
  },
  {
    title: "Exceptional Craftsmanship",
    description: "Every seam finished by hand by master tailors.",
  },
  {
    title: "Authentic Nigerian Fashion",
    description: "Heritage prints and silhouettes, made for the present day.",
  },
  {
    title: "Modern Corporate Styles",
    description: "Sharp tailoring designed for the executive wardrobe.",
  },
  {
    title: "Fast Delivery",
    description: "From atelier to doorstep, swiftly and securely.",
  },
  {
    title: "Customer Satisfaction",
    description: "A fit and finish guaranteed, every single order.",
  },
];

export const reviews = [
  {
    name: "Amaka O.",
    role: "Corporate Client",
    rating: 5,
    quote: "Outstanding quality and excellent customer service. The fit was perfect.",
  },
  {
    name: "Chidi E.",
    role: "Wedding Client",
    rating: 5,
    quote: "Daniel Clothings exceeded my expectations. Elegant and professional.",
  },
  {
    name: "Folake A.",
    role: "Event Client",
    rating: 5,
    quote: "Beautiful traditional attire. I received compliments throughout the event.",
  },
  {
    name: "Tunde B.",
    role: "Repeat Customer",
    rating: 5,
    quote: "The craftsmanship is exceptional.",
  },
];

export const trustStats = [
  { value: 10000, suffix: "+", label: "Happy Customers" },
  { value: 500, suffix: "+", label: "Corporate Clients" },
  { value: 4.9, suffix: "★", label: "Average Rating", decimals: 1 },
  { value: 36, suffix: " States", label: "Nationwide Delivery" },
];

export const showcaseImages = [
  { id: 1, label: "Ankara Editorial", tall: true },
  { id: 2, label: "Agbada Ceremony", tall: false },
  { id: 3, label: "Senator Tailoring", tall: false },
  { id: 4, label: "Corporate Suiting", tall: true },
  { id: 5, label: "Women's Luxury", tall: false },
  { id: 6, label: "Casual Edit", tall: true },
  { id: 7, label: "Studio Detail", tall: false },
  { id: 8, label: "Runway Moment", tall: false },
];

export const socialLinks = [
  {
    name: "WhatsApp",
    href: "https://wa.me/2349132715125",
    color: "#25D366",
  },
  {
    name: "Telegram",
    href: "https://t.me/DanielClothings000",
    color: "#229ED9",
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@danielclothings_",
    color: "#FFFFFF",
  },
];
