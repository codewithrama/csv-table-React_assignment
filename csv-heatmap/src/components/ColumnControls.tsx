import type { ColumnConfig } from "../types";

interface Props {
  columns: ColumnConfig[];
  hidden: string[];
  onToggle: (key: string) => void;
  onFreezeChange: (key: string | null) => void;
}

function ColumnControls({ columns, hidden, onToggle, onFreezeChange }: Props) {
  return (
    <>
      <div style={{ marginBottom: "16px" }}>
        <strong>Show / Hide Columns:</strong>
        {columns.map((col) => (
          <label key={col.key} style={{ marginLeft: "12px" }}>
            <input
              type="checkbox"
              checked={!hidden.includes(col.key)}
              onChange={() => onToggle(col.key)}
            />
            {col.label}
          </label>
        ))}
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label>
          Freeze columns until:&nbsp;
          <select onChange={(e) => onFreezeChange(e.target.value || null)}>
            <option value="">None</option>
            {columns.map((col) => (
              <option key={col.key} value={col.key}>
                {col.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </>
  );
}

export default ColumnControls;
