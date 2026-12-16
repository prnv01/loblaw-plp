export type Category = string;

export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: Category;
  image: string;
  rating: Rating;
}

export interface PromoBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

/** Maps each rich content type to its component props. Add new types here. */
export interface ContentPropsMap {
  promoBanner: PromoBannerProps;
}

export type ContentType = keyof ContentPropsMap;

export type ContentSlot = {
  [K in ContentType]: {
    id: string;
    type: K;
    /** Number of full product rows rendered above this slot. */
    afterRow: number;
    props: ContentPropsMap[K];
  };
}[ContentType];

export type GridItem =
  | { kind: "product"; product: Product }
  | { kind: "content"; slot: ContentSlot; gridRow: number };
