export function toSlug(input: string, max = 80): string {
  const slug = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max)
    .replace(/-+$/g, "");
  if (!slug) throw new Error("INVALID_SLUG");
  return slug;
}
