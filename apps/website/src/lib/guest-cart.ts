const GUEST_KEY_STORAGE = "rcp_guest_key";

export function getOrCreateGuestKey(): string {
  if (typeof window === "undefined") return "";
  let key = localStorage.getItem(GUEST_KEY_STORAGE);
  if (!key) {
    key = crypto.randomUUID().replace(/-/g, "");
    localStorage.setItem(GUEST_KEY_STORAGE, key);
  }
  return key;
}

export function getGuestKey(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(GUEST_KEY_STORAGE);
}

export function setGuestKey(key: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(GUEST_KEY_STORAGE, key);
}

export function clearGuestKey(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(GUEST_KEY_STORAGE);
}
