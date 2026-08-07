import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyRelease,
  applyReserve,
  applySale,
  availableQty,
  lineTotalMinor,
} from "./inventory.math";

describe("inventory reserve", () => {
  it("reserves when stock available", () => {
    const next = applyReserve({ onHand: 10, reserved: 2 }, 3);
    assert.equal(next.reserved, 5);
    assert.equal(availableQty(next), 5);
  });

  it("rejects oversell on reserve", () => {
    assert.throws(
      () => applyReserve({ onHand: 5, reserved: 3 }, 3),
      /INSUFFICIENT_STOCK/,
    );
  });

  it("releases reserved quantity", () => {
    const next = applyRelease({ onHand: 10, reserved: 4 }, 2);
    assert.deepEqual(next, { onHand: 10, reserved: 2 });
  });

  it("applies sale against reserved", () => {
    const next = applySale({ onHand: 10, reserved: 3 }, 3);
    assert.deepEqual(next, { onHand: 7, reserved: 0 });
  });
});

describe("pricing", () => {
  it("computes line total in minor units", () => {
    assert.equal(lineTotalMinor(1_000_000, 3), 3_000_000);
  });
});
