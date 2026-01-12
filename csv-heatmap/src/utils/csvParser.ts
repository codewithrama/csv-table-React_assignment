import type { RawCSVRow, BOMRow } from "../types";

const toNumber = (value: string): number => {
  const num = Number(value);
  return isNaN(num) ? 0 : num;
};

export function normalizeCSVData(rows: RawCSVRow[]): BOMRow[] {
  return rows.map((row) => ({
    itemCode: row["Item Code"],
    material: row.Material,
    quantity: toNumber(row.Quantity),
    estimatedRate: toNumber(row["Estimated Rate"]),
    suppliers: {
      supplier1: toNumber(row["Supplier 1"]),
      supplier2: toNumber(row["Supplier 2"]),
      supplier3: toNumber(row["Supplier 3"]),
      supplier4: toNumber(row["Supplier 4"]),
      supplier5: toNumber(row["Supplier 5"]),
    },
  }));
}
