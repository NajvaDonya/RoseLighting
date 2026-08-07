import type { ProductOrigin } from "@rose-lighting/database";

export type ProductAttributes = {
  family: string;
  style: string;
  origin: string;
};

type CategoryWithParent = {
  nameFa: string;
  parent?: { nameFa: string } | null;
};

const ORIGIN_FA: Record<ProductOrigin, string> = {
  IMPORTED: "وارداتی",
  DOMESTIC: "داخلی",
};

export function mapProductAttributes(
  category: CategoryWithParent,
  origin: ProductOrigin,
): ProductAttributes {
  if (category.parent) {
    return {
      family: category.parent.nameFa,
      style: category.nameFa,
      origin: ORIGIN_FA[origin],
    };
  }
  return {
    family: category.nameFa,
    style: category.nameFa,
    origin: ORIGIN_FA[origin],
  };
}

export async function resolveCategoryFilterIds(
  findCategory: (slug: string) => Promise<{
    id: string;
    children: Array<{ id: string }>;
  } | null>,
  categorySlug: string,
): Promise<string[] | undefined> {
  const category = await findCategory(categorySlug);
  if (!category) return undefined;
  return [category.id, ...category.children.map((child) => child.id)];
}
