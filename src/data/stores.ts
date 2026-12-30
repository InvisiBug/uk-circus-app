import type { EventVendor } from "@/lib/types";

export const storeData: { vendors: (EventVendor & { id: string; number: number })[] } = {
  vendors: [
    {
      id: "rd-buugeng",
      number: 1,
      name: "RD Buugeng",
      description: "Flow and juggling props for practice and performance.",
      offerings: ["Buugeng", "Halfgen", "Fan", "Eight Ring", "Iso Stick", "Poi", "Balls", "Rings"],
      availableOnSite: true,
    },
    { id: "madame-jo", number: 2, name: "Madame Jo", availableOnSite: true },
    {
      id: "phoenix-merch",
      number: 3,
      name: "Phoenix Merche",
      description: "T-shirts, tank tops and zip hoodies with prints from the current Phoenix event.",
      availableOnSite: true,
    },
    {
      id: "glowarts",
      number: 4,
      name: "GlowArts",
      description: "Fire and flow arts products from a long-time member of the community.",
      availableOnSite: true,
    },
    { id: "one-spirit-vibes", number: 5, name: "One Spirit Vibes", availableOnSite: true },
    { id: "feuershow-online-shop", number: 6, name: "Feuershow.de Onlineshop", availableOnSite: true },
    {
      id: "akrobat",
      number: 7,
      name: "Akrobat",
      description: "Flow art from all over the world.",
      availableOnSite: true,
    },
    {
      id: "gora-fire-gear",
      number: 8,
      name: "Gora Fire Gear",
      description: "Professional fire equipment, including Dragonstaff gear, from an experienced fire performer.",
      availableOnSite: true,
    },
    { id: "easypixel-hypnoizm", number: 9, name: "EasyPixel & Hypnoizm", availableOnSite: true },
    {
      id: "laboratorio-giallo",
      number: 10,
      name: "Laboratorio Giallo",
      description: "Customize clothes together with colours and designs of your choice.",
      availableOnSite: true,
    },
  ],
};
