function categoryImage(fileName: string) {
  return `/images/${encodeURIComponent(fileName)}`;
}

export const categories = [
  {
    id: "cement-construction",
    name: "Cement & Construction",
    slug: "cement-construction",
    image: categoryImage("Cement & Construction.webp"),
    blurb: "Cement bags and construction materials for foundations, plaster, and masonry.",
  },
  {
    id: "plywood-boards",
    name: "Plywood & Boards",
    slug: "plywood-boards",
    image: categoryImage("Plywood & Boards.webp"),
    blurb: "Plywood, boards, and sheet materials for furniture, interiors, and site work.",
  },
  {
    id: "tile-stone-solutions",
    name: "Tile & Stone Solutions",
    slug: "tile-stone-solutions",
    image: categoryImage("Tile & Stone Solutions.webp"),
    blurb: "Floor and wall tiles and stone solutions for kitchens, bathrooms, and living spaces.",
  },
  {
    id: "paints-wall-finishes",
    name: "Paints & Wall Finishes",
    slug: "paints-wall-finishes",
    image: categoryImage("Paints & Wall Finishes.webp"),
    blurb: "Interior, exterior, and wall finishing paints for homes and shops.",
  },
  {
    id: "waterproofing-solutions",
    name: "Waterproofing Solutions",
    slug: "waterproofing-solutions",
    image: categoryImage("Waterproofing Solutions.webp"),
    blurb: "Waterproofing products that protect roofs, walls, and wet areas from leakage.",
  },
  {
    id: "plumbing-water-tanks",
    name: "Plumbing & Water Tanks",
    slug: "plumbing-water-tanks",
    image: categoryImage("Plumbing & Water Tanks.webp"),
    blurb: "Pipes, fittings, plumbing supplies, and water tanks for homes and buildings.",
  },
  {
    id: "electrical-supplies",
    name: "Electrical Supplies",
    slug: "electrical-supplies",
    image: categoryImage("Electrical Supplies.webp"),
    blurb: "Switches, wiring, and electrical supplies for household and site installations.",
  },
  {
    id: "led-lighting",
    name: "LED Lighting",
    slug: "led-lighting",
    image: categoryImage("LED Lighting.webp"),
    blurb: "LED bulbs and lighting products for homes, shops, and work areas.",
  },
  {
    id: "fevicol-adhesives",
    name: "Fevicol & Adhesives",
    slug: "fevicol-adhesives",
    image: categoryImage("Fevicol & Adhesives.webp"),
    blurb: "Fevicol and adhesives for woodwork, bonding, and everyday repairs.",
  },
  {
    id: "power-hand-tools",
    name: "Power & Hand Tools",
    slug: "power-hand-tools",
    image: categoryImage("power & hand tools.webp"),
    blurb: "Power tools and hand tools for installation, repair, and construction work.",
  },
  {
    id: "general-hardware",
    name: "General Hardware",
    slug: "general-hardware",
    image: categoryImage("general hardware.webp"),
    blurb: "General hardware and everyday supplies for home, shop, and site needs.",
  },
  {
    id: "kitchen-accessories",
    name: "Kitchen Accessories",
    slug: "kitchen-accessories",
    image: categoryImage("Kitchen Accessories.webp"),
    blurb: "Kitchen accessories and fittings for storage, preparation, and daily use.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
