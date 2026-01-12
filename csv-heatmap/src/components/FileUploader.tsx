import Papa from "papaparse";
import { useNavigate } from "react-router-dom";
import { normalizeCSVData } from "../utils/csvParser";
import type { RawCSVRow } from "../types";

function FileUploader() {
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse<RawCSVRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const normalizedData = normalizeCSVData(result.data);
        sessionStorage.setItem("csvData", JSON.stringify(normalizedData));
        navigate("/table");
      },
    });
  };

  return <input type="file" accept=".csv" onChange={handleFileChange} />;
}

export default FileUploader;
