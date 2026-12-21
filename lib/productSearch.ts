import products from "@/data/product.json";
import { categories } from "@/lib/categories";

export function searchProducts(query: string, category?: string) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const categoryNames = new Map<string, string>(
    categories.map((item) => [item.slug, item.name.toLowerCase()]),
  );

  return products.filter((product) => {
    if (category && category !== "all" && product.category !== category) {
      return false;
    }
    if (terms.length === 0) return true;

    const text = [
      product.name,
      product.description,
      categoryNames.get(product.category) ?? "",
      product.category.replace(/-/g, " "),
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => text.includes(term));
  });
}
