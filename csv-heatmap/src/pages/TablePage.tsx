import { useState, useMemo } from "react";
import type { BOMRow } from "../types";
import HeatmapTable from "../components/HeatmapTable";
import ColumnControls from "../components/ColumnControls";
import { columns } from "../utils/columns";

function TablePage() {
  const data = sessionStorage.getItem("csvData");
  const rows: BOMRow[] = data ? JSON.parse(data) : [];

  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [freezeUntil, setFreezeUntil] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const toggleColumn = (key: string) => {
    setHiddenColumns((prev) =>
      //new
      prev.includes(key) ? prev.filter((c) => c !== key) : [...prev, key]
    );
  };

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const sortedRows = useMemo(() => {
    if (!sortKey) return rows;

    return [...rows].sort((a, b) => {
      const aVal = sortKey.startsWith("supplier")
        ? a.suppliers[sortKey as keyof typeof a.suppliers]
        : (a as any)[sortKey];

      const bVal = sortKey.startsWith("supplier")
        ? b.suppliers[sortKey as keyof typeof b.suppliers]
        : (b as any)[sortKey];

      return sortDir === "asc" ? aVal - bVal : bVal - aVal;
    });
  }, [rows, sortKey, sortDir]);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Bill of Materials</h2>

      <ColumnControls
        columns={columns}
        hidden={hiddenColumns}
        onToggle={toggleColumn}
        onFreezeChange={setFreezeUntil}
      />
      <div
        style={{
          maxWidth: "100%",
          overflowX: "auto",
        }}
      >
        <HeatmapTable
          rows={sortedRows}
          hiddenColumns={hiddenColumns}
          onSort={handleSort}
          freezeUntil={freezeUntil}
        />
      </div>
    </div>
  );
}

export default TablePage;
