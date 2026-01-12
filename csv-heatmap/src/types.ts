export interface RawCSVRow {
  "Item Code": string;
  Material: string;
  Quantity: string;
  "Estimated Rate": string;
  "Supplier 1": string;
  "Supplier 2": string;
  "Supplier 3": string;
  "Supplier 4": string;
  "Supplier 5": string;
}

export interface SupplierRates {
  supplier1: number;
  supplier2: number;
  supplier3: number;
  supplier4: number;
  supplier5: number;
}

export interface BOMRow {
  itemCode: string;
  material: string;
  quantity: number;
  estimatedRate: number;
  suppliers: SupplierRates;
}

export interface ColumnConfig {
  key: string;
  label: string;
  isSupplier?: boolean;
}
