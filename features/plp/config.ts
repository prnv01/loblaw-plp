import type { ContentSlot } from "./types";

export const PRODUCTS_API_URL = "https://fakestoreapi.com/products";

export const PRODUCTS_QUERY_KEY = ["products"] as const;

export const PRODUCTS_STALE_TIME_MS = 5 * 60 * 1000;

/** Mirrors the column breakpoints in ProductGrid.module.css (2 / 3 / 4 columns). */
export const PRODUCT_IMAGE_SIZES =
  "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw";

/** Widest column count in ProductGrid.module.css. */
export const MAX_COLUMNS = 4;

export const SKELETON_TILE_COUNT = 8;

export const MAX_RATING = 5;

export const PAGE_SIZE = 8;

/** How early the next page is revealed before the sentinel reaches the viewport. */
export const INFINITE_SCROLL_ROOT_MARGIN = "200px";

/** Rich content placed full-width inside the product grid. */
export const CONTENT_SLOTS: ContentSlot[] = [
  {
    id: "holiday-promo",
    type: "promoBanner",
    afterRow: 2,
    props: {
      eyebrow: "Limited time",
      title: "Holiday Savings Event",
      description: "Discover seasonal favourites across every category.",
    },
  },
];
