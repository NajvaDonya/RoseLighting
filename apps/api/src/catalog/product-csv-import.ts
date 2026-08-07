export const PRODUCT_CSV_HEADERS = [
  "nameFa",
  "slug",
  "descriptionFa",
  "categorySlug",
  "supplierName",
  "origin",
  "sku",
  "purchasePriceMinor",
  "priceMinor",
  "onHand",
  "imageUrl",
] as const;

export type ProductCsvHeader = (typeof PRODUCT_CSV_HEADERS)[number];

export type ProductCsvRow = Record<ProductCsvHeader, string>;

const BOM = "\uFEFF";

export function buildProductImportTemplateCsv(): string {
  const header = PRODUCT_CSV_HEADERS.join(",");
  const example = [
    "لوستر شاخه‌ای نمونه",
    "",
    "",
    "chandelier-branch",
    "پیش‌فرض",
    "IMPORTED",
    "SAMPLE-SKU-001",
    "7000000",
    "10000000",
    "5",
    "",
  ]
    .map(csvEscape)
    .join(",");
  return `${BOM}${header}\n${example}\n`;
}

function csvEscape(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/** Parse a single CSV line with RFC4180-style quotes. */
export function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

export function parseProductCsv(content: string): {
  rows: Array<{ rowNumber: number; data: ProductCsvRow }>;
  error?: string;
} {
  const text = content.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const lines = text.split("\n").filter((line) => line.trim().length > 0);
  if (lines.length < 1) {
    return { rows: [], error: "فایل خالی است." };
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.trim());
  for (const required of PRODUCT_CSV_HEADERS) {
    if (!headers.includes(required)) {
      return { rows: [], error: `ستون الزامی یافت نشد: ${required}` };
    }
  }

  const rows: Array<{ rowNumber: number; data: ProductCsvRow }> = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cells = parseCsvLine(lines[i]);
    const data = {} as ProductCsvRow;
    for (const key of PRODUCT_CSV_HEADERS) {
      const idx = headers.indexOf(key);
      data[key] = idx >= 0 ? (cells[idx] ?? "").trim() : "";
    }
    const empty = PRODUCT_CSV_HEADERS.every((k) => !data[k]);
    if (empty) continue;
    rows.push({ rowNumber: i + 1, data });
  }

  return { rows };
}
