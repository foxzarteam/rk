export const categories = [
  {
    id: "cement",
    name: "Cement",
    slug: "cement",
    image: "/images/cement-1.jpg",
    blurb: "OPC and PPC cement bags for strong foundations and plaster work.",
  },
  {
    id: "steel",
    name: "Steel & Metal",
    slug: "steel",
    image: "/images/steel-1.jpg",
    blurb: "TMT bars, binding wire, and metal supplies for construction sites.",
  },
  {
    id: "paints",
    name: "Paints & Finishes",
    slug: "paints",
    image: "/images/paints-1.jpg",
    blurb: "Interior, exterior, and finishing paints for homes and shops.",
  },
  {
    id: "electrical",
    name: "Electrical & Lighting",
    slug: "electrical",
    image: "/images/electrical-1.jpg",
    blurb: "LED lighting, switches, and wiring essentials for every project.",
  },
  {
    id: "tiles",
    name: "Tiles",
    slug: "tiles",
    image: "/images/tiles-1.jpg",
    blurb: "Floor and wall tiles for kitchens, bathrooms, and living spaces.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
