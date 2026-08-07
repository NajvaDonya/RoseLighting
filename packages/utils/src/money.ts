export type Money = { amountMinor: number; currency: string };

export function money(amountMinor: number, currency = "IRR"): Money {
  if (!Number.isInteger(amountMinor) || amountMinor < 0) {
    throw new Error("INVALID_MONEY");
  }
  return { amountMinor, currency };
}

export function addMoney(a: Money, b: Money): Money {
  if (a.currency !== b.currency) throw new Error("CURRENCY_MISMATCH");
  return money(a.amountMinor + b.amountMinor, a.currency);
}

export function mulMoney(a: Money, qty: number): Money {
  if (!Number.isInteger(qty) || qty < 0) throw new Error("INVALID_QTY");
  return money(a.amountMinor * qty, a.currency);
}
