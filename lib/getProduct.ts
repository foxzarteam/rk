import products from "@/data/dummy.json";
import { Product } from "@/types/product";

export function getProductById(productId: string) {
  return (products as Product[]).find(
    (product) => String(product.id) === String(productId),
  );
}

export function getAllProducts() {
  return products as Product[];
}
