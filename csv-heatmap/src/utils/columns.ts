import type { ColumnConfig } from "../types";

export const columns: ColumnConfig[] = [
  { key: "itemCode", label: "Item Code" },
  { key: "material", label: "Material" },
  { key: "quantity", label: "Quantity" },
  { key: "estimatedRate", label: "Estimated Rate" },

  { key: "supplier1", label: "Supplier 1", isSupplier: true },
  { key: "supplier2", label: "Supplier 2", isSupplier: true },
  { key: "supplier3", label: "Supplier 3", isSupplier: true },
  { key: "supplier4", label: "Supplier 4", isSupplier: true },
  { key: "supplier5", label: "Supplier 5", isSupplier: true },
];
