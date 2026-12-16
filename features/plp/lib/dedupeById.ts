import type { Product } from "../types";

export function dedupeById(products: Product[]): Product[] {
  const seen = new Set<Product["id"]>();
  return products.filter((product) => {
    if (seen.has(product.id)) {
      return false;
    }
    seen.add(product.id);
    return true;
  });
}
