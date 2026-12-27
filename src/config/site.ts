export const site = {
  name: "Aurel Studio",
  subline: "Interiors & Spaces",
  tagline: "Spaces designed around you.",
  headline: ["Make room for", "the life you love."],
  description:
    "Thoughtfully designed interiors that reflect your lifestyle, personality and the way you call a space home.",
  email: "",
  city: "Hyderabad",
  whatsapp: "",
  phone: "",
  socials: [] as { name: string; url: string }[],
};
export const navigation = [
  ["Home", "/"],
  ["Our Work", "/projects"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;
export const rates = {
  Residential: {
    Essential: [900, 1200],
    Premium: [1300, 1800],
    Luxury: [2000, 3000],
  },
  Commercial: {
    Essential: [1000, 1400],
    Premium: [1600, 2200],
    Luxury: [2500, 3500],
  },
} as const;
