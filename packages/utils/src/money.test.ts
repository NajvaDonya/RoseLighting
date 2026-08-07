import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { addMoney, money, mulMoney } from "./money";

describe("money", () => {
  it("adds same currency", () => {
    assert.deepEqual(addMoney(money(100), money(50)), money(150));
  });

  it("multiplies quantity", () => {
    assert.deepEqual(mulMoney(money(1000), 3), money(3000));
  });
});
