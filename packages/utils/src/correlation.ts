import { randomUUID } from "crypto";

export function createCorrelationId(existing?: string | null): string {
  if (existing && existing.trim()) return existing.trim().slice(0, 128);
  return randomUUID();
}
