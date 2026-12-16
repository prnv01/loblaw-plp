import type { Category, Product } from "../types";

export function getCategories(products: Product[]): Category[] {
  return Array.from(new Set(products.map((product) => product.category))).sort();
}
