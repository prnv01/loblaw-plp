import Image from "next/image";
import { PRODUCT_IMAGE_SIZES } from "../config";
import { formatPrice } from "../lib/formatPrice";
import type { Product } from "../types";
import styles from "./ProductTile.module.css";
import { Rating } from "./Rating";

interface ProductTileProps {
  product: Product;
}

export function ProductTile({ product }: ProductTileProps) {
  return (
    <article className={styles.tile}>
      <div className={styles.imageWrapper}>
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes={PRODUCT_IMAGE_SIZES}
          className={styles.image}
        />
      </div>
      <h2 className={styles.title} title={product.title}>
        {product.title}
      </h2>
      <p className={styles.price}>{formatPrice(product.price)}</p>
      <Rating rate={product.rating.rate} count={product.rating.count} />
      <button
        type="button"
        className={styles.button}
        aria-label={`Add ${product.title} to cart`}
      >
        Add to Cart
      </button>
    </article>
  );
}
