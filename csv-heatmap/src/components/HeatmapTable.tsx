import type { BOMRow } from "../types";
import { getHeatmapColor } from "../utils/heatmap";
import { getPercentageDifference } from "../utils/calculations";

interface Props {
  rows: BOMRow[];
  hiddenColumns: string[];
  onSort: (key: string) => void;
  freezeUntil: string | null;
}

const supplierKeys: (keyof BOMRow["suppliers"])[] = [
  "supplier1",
  "supplier2",
  "supplier3",
  "supplier4",
  "supplier5",
];

// Column order is IMPORTANT for freezing
const columnOrder = [
  "itemCode",
  "material",
  "quantity",
  "estimatedRate",
  "supplier1",
  "supplier2",
  "supplier3",
  "supplier4",
  "supplier5",
];

function HeatmapTable({ rows, hiddenColumns, onSort, freezeUntil }: Props) {
  // Build list of visible columns in order
  const visibleColumns = columnOrder.filter(
    (key) => !hiddenColumns.includes(key)
  );

  // Determine which columns should be frozen
  const freezeIndex =
    freezeUntil !== null ? visibleColumns.indexOf(freezeUntil) : -1;

  // Estimated column widths (in pixels) for calculating left positions
  const columnWidths: Record<string, number> = {
    itemCode: 120,
    material: 150,
    quantity: 100,
    estimatedRate: 130,
    supplier1: 120,
    supplier2: 120,
    supplier3: 120,
    supplier4: 120,
    supplier5: 120,
  };

  // Helper to get freeze styles
  const getFreezeStyle = (colKey: string) => {
    if (freezeIndex === -1) {
      return {};
    }

    const colVisibleIndex = visibleColumns.indexOf(colKey);
    if (colVisibleIndex === -1 || colVisibleIndex > freezeIndex) {
      return {};
    }

    // Calculate left position based on widths of previous frozen columns
    let left = 0;
    for (let i = 0; i < colVisibleIndex; i++) {
      const prevKey = visibleColumns[i];
      left += columnWidths[prevKey] || 120;
    }

    return {
      position: "sticky" as const,
      left: `${left}px`,
      backgroundColor: "#fff",
      zIndex: 10 + (freezeIndex - colVisibleIndex),
    };
  };

  return (
    <table
      border={1}
      cellPadding={8}
      cellSpacing={0}
      style={{
        borderCollapse: "separate",
        borderSpacing: 0,
        minWidth: "1200px", // forces horizontal scroll
      }}
    >
      <thead>
        <tr>
          {!hiddenColumns.includes("itemCode") && (
            <th
              style={{
                cursor: "pointer",
                ...getFreezeStyle("itemCode"),
              }}
              onClick={() => onSort("itemCode")}
            >
              Item Code
            </th>
          )}

          {!hiddenColumns.includes("material") && (
            <th
              style={{
                cursor: "pointer",
                ...getFreezeStyle("material"),
              }}
              onClick={() => onSort("material")}
            >
              Material
            </th>
          )}

          {!hiddenColumns.includes("quantity") && (
            <th
              style={{
                cursor: "pointer",
                ...getFreezeStyle("quantity"),
              }}
              onClick={() => onSort("quantity")}
            >
              Quantity
            </th>
          )}

          {!hiddenColumns.includes("estimatedRate") && (
            <th
              style={{
                cursor: "pointer",
                ...getFreezeStyle("estimatedRate"),
              }}
              onClick={() => onSort("estimatedRate")}
            >
              Estimated Rate
            </th>
          )}

          {supplierKeys.map((key, index) =>
            !hiddenColumns.includes(key) ? (
              <th
                key={key}
                style={{
                  cursor: "pointer",
                  ...getFreezeStyle(key),
                }}
                onClick={() => onSort(key)}
              >
                Supplier {index + 1}
              </th>
            ) : null
          )}
        </tr>
      </thead>

      <tbody>
        {rows.map((row, rowIndex) => {
          const supplierValues = supplierKeys.map((key) => row.suppliers[key]);
          const min = Math.min(...supplierValues);
          const max = Math.max(...supplierValues);

          return (
            <tr key={rowIndex}>
              {!hiddenColumns.includes("itemCode") && (
                <td style={getFreezeStyle("itemCode")}>{row.itemCode}</td>
              )}

              {!hiddenColumns.includes("material") && (
                <td style={getFreezeStyle("material")}>{row.material}</td>
              )}

              {!hiddenColumns.includes("quantity") && (
                <td style={getFreezeStyle("quantity")}>{row.quantity}</td>
              )}

              {!hiddenColumns.includes("estimatedRate") && (
                <td style={getFreezeStyle("estimatedRate")}>
                  {row.estimatedRate}
                </td>
              )}

              {supplierKeys.map((key) => {
                if (hiddenColumns.includes(key)) return null;

                const value = row.suppliers[key];

                return (
                  <td
                    key={key}
                    style={{
                      ...getFreezeStyle(key),
                      backgroundColor: getHeatmapColor(value, min, max),
                      textAlign: "center",
                      fontWeight: "bold",
                    }}
                  >
                    <div>{value}</div>
                    <div style={{ fontSize: "12px", opacity: 0.8 }}>
                      {getPercentageDifference(row.estimatedRate, value)}
                    </div>
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default HeatmapTable;
