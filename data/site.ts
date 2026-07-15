export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "#services" },
  { label: "Feedback", href: "#feedback" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "05+", label: "Years of experience" },
  { value: "45+", label: "Projects delivered" },
  { value: "100%", label: "Client satisfaction" },
];

export const services = [
  {
    number: "01",
    title: "Graphic Design",
    description:
      "Bold social posts, brand visuals, banners and marketing materials designed to make your business memorable.",
    tags: ["Social posts", "Branding", "Banners"],
    image: "/images/graphic-design.jpg",
    href: "https://www.fiverr.com/s/qZKmad",
  },
  {
    number: "02",
    title: "Facebook & Instagram Ads",
    description:
      "Audience research, campaign setup, retargeting, pixel configuration and ongoing optimization built around growth.",
    tags: ["Meta ads", "Retargeting", "Optimization"],
    image: "/images/facebook-ads.jpg",
    href: "https://www.fiverr.com/s/R38gwD",
  },
  {
    number: "03",
    title: "Social Media Setup",
    description:
      "Professional business account creation, page setup and optimization across the platforms your customers use.",
    tags: ["Setup", "Optimization", "Management"],
    image: "/images/social-media.jpg",
    href: "https://www.fiverr.com/s/wkEp3Kr",
  },
  {
    number: "04",
    title: "Instagram Organic Growth",
    description:
      "Real audience research and hands-on engagement designed to attract active followers without bots or shortcuts.",
    tags: ["Organic growth", "Engagement", "Research"],
    image: "/images/instagram-growth.jpg",
    href: "https://www.fiverr.com/jahidulislam917",
  },
];

export type ProjectCategory = "Design" | "Marketing" | "Social Media";

export const projects: Array<{
  title: string;
  category: ProjectCategory;
  description: string;
  image: string;
  accent: "teal" | "orange" | "ink" | "sky";
}> = [
  {
    title: "Graphic Design Collection",
    category: "Design",
    description: "Logo, social post, banner and campaign creative work.",
    image: "/images/graphic-design.jpg",
    accent: "teal",
  },
  {
    title: "Meta Ads Campaign",
    category: "Marketing",
    description: "Targeted campaign design, setup and optimization.",
    image: "/images/facebook-ads.jpg",
    accent: "orange",
  },
  {
    title: "Social Business Launch",
    category: "Social Media",
    description: "Business profiles created, optimized and ready to grow.",
    image: "/images/social-media.jpg",
    accent: "ink",
  },
  {
    title: "Instagram Growth System",
    category: "Social Media",
    description: "Organic growth strategy focused on real engagement.",
    image: "/images/instagram-growth.jpg",
    accent: "sky",
  },
];

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/jahidulislam917" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jahidulislam917" },
  { label: "Instagram", href: "https://www.instagram.com/jahidulislam.917" },
  { label: "Fiverr", href: "https://www.fiverr.com/jahidulislam917" },
];
