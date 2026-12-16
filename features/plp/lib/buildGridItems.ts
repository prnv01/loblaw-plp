import type { ContentSlot, GridItem, Product } from "../types";

/**
 * Merges products and rich content slots into one ordered list of grid items.
 *
 * A slot is included only when enough products exist to fill its `afterRow`
 * rows at the widest layout, so it never leaves gaps at any breakpoint.
 * Each slot gets an explicit grid row; products auto-flow around it.
 */
export function buildGridItems(
  products: Product[],
  slots: ContentSlot[],
  maxColumns: number,
): GridItem[] {
  const eligibleSlots = slots
    .filter((slot) => products.length >= slot.afterRow * maxColumns)
    .sort((a, b) => a.afterRow - b.afterRow);

  const items: GridItem[] = [];
  let slotIndex = 0;

  const insertSlotsUpTo = (productIndex: number) => {
    while (
      slotIndex < eligibleSlots.length &&
      eligibleSlots[slotIndex].afterRow * maxColumns <= productIndex
    ) {
      const slot = eligibleSlots[slotIndex];
      items.push({ kind: "content", slot, gridRow: slot.afterRow + slotIndex + 1 });
      slotIndex += 1;
    }
  };

  products.forEach((product, index) => {
    insertSlotsUpTo(index);
    items.push({ kind: "product", product });
  });
  insertSlotsUpTo(products.length);

  return items;
}
