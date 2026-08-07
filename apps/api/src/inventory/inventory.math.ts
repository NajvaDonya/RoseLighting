/** Pure inventory math — never allow negative available/onHand/reserved. */

export type InventorySnapshot = {
  onHand: number;
  reserved: number;
};

export function availableQty(inv: InventorySnapshot): number {
  return Math.max(0, inv.onHand - inv.reserved);
}

export function applyReserve(
  inv: InventorySnapshot,
  quantity: number,
): InventorySnapshot {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("INVALID_QTY");
  }
  if (availableQty(inv) < quantity) {
    throw new Error("INSUFFICIENT_STOCK");
  }
  return { onHand: inv.onHand, reserved: inv.reserved + quantity };
}

export function applyRelease(
  inv: InventorySnapshot,
  quantity: number,
): InventorySnapshot {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("INVALID_QTY");
  }
  if (inv.reserved < quantity) {
    throw new Error("RELEASE_EXCEEDS_RESERVED");
  }
  return { onHand: inv.onHand, reserved: inv.reserved - quantity };
}

export function applySale(
  inv: InventorySnapshot,
  quantity: number,
): InventorySnapshot {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("INVALID_QTY");
  }
  if (inv.reserved < quantity || inv.onHand < quantity) {
    throw new Error("SALE_EXCEEDS_STOCK");
  }
  return {
    onHand: inv.onHand - quantity,
    reserved: inv.reserved - quantity,
  };
}

export function lineTotalMinor(unitPriceMinor: number, quantity: number): number {
  if (!Number.isInteger(unitPriceMinor) || unitPriceMinor < 0) {
    throw new Error("INVALID_MONEY");
  }
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new Error("INVALID_QTY");
  }
  return unitPriceMinor * quantity;
}
