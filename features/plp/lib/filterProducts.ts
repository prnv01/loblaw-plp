import type { Category, Product } from "../types";

export function filterProducts(
  products: Product[],
  category: Category | null,
): Product[] {
  if (category === null) {
    return products;
  }
  return products.filter((product) => product.category === category);
}
