import { PRODUCTS_API_URL } from "../config";
import type { Product, Rating } from "../types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRating(value: unknown): value is Rating {
  return (
    isRecord(value) &&
    typeof value.rate === "number" &&
    typeof value.count === "number"
  );
}

function isProduct(value: unknown): value is Product {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.title === "string" &&
    typeof value.price === "number" &&
    typeof value.description === "string" &&
    typeof value.category === "string" &&
    typeof value.image === "string" &&
    isRating(value.rating)
  );
}

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(PRODUCTS_API_URL, { signal });

  if (!response.ok) {
    throw new Error(`Failed to load products (status ${response.status})`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Unexpected products response");
  }

  return data.filter(isProduct);
}
