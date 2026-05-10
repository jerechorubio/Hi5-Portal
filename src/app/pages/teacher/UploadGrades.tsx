import React, { useState } from "react";
import { Download, Upload, CheckCircle, AlertTriangle, FileSpreadsheet, X, Info } from "lucide-react";

const MOCK_PREVIEW = [
  { row: 1, lrn: "123456789012", name: "Maria Santos", grade: 7, math: 92, english: 88, science: 95, filipino: 85, ap: 90, mapeh: 93, tle: 87, values: 91, avg: 90.1, valid: true },
  { row: 2, lrn: "123456789013", name: "Juan dela Cruz", grade: 7, math: 87, english: 90, science: 83, filipino: 86, ap: 88, mapeh: 84, tle: 89, values: 85, avg: 86.5, valid: true },
  { row: 3, lrn: "INVALID_LRN", name: "Unknown Student", grade: 7, math: 78, english: 80, science: 75, filipino: 77, ap: 79, mapeh: 82, tle: 76, values: 80, avg: 78.4, valid: false, error: "LRN format invalid (must be 12 digits)" },
  { row: 4, lrn: "123456789014", name: "Ana Reyes", grade: 8, math: 82, english: 79, science: 84, filipino: 81, ap: 80, mapeh: 85, tle: 83, values: 82, avg: 82.0, valid: true },
  { row: 5, lrn: "123456789015", name: "Carlo Mendoza", grade: 8, math: 105, english: 77, science: 80, filipino: 75, ap: 78, mapeh: 79, tle: 76, values: 78, avg: 81.0, valid: false, error: "Math grade exceeds 100 (value: 105)" },
  { row: 6, lrn: "123456789016", name: "Sofia Villanueva", grade: 9, math: 96, english: 94, science: 97, filipino: 93, ap: 95, mapeh: 96, tle: 92, values: 95, avg: 94.8, valid: true },
  { row: 7, lrn: "123456789017", name: "Miguel Torres", grade: 9, math: 88, english: 87, science: 90, filipino: 86, ap: 89, mapeh: 91, tle: 88, values: 90, avg: 88.6, valid: true },
];

type Stage = "idle" | "uploading" | "preview" | "importing" | "done";

const getSectionLabel = (avg: number): { label: string; color: string } => {
  if (avg >= 90) return { label: "Star Section", color: "bg-yellow-100 text-yellow-700" };
  if (avg >= 85) return { label: "Gold Section", color: "bg-amber-100 text-amber-700" };
  if (avg >= 80) return { label: "Silver Section", color: "bg-gray-100 text-gray-700" };
  if (avg >= 75) return { label: "Regular Section", color: "bg-blue-100 text-blue-700" };
  return { label: "Non-Reader Section", color: "bg-red-100 text-red-700" };
};

export function UploadGrades() {
  const [stage, setStage] = useState<Stage>("idle");
  const [fileName, setFileName] = useState("");
  const [progress, setProgress] = useState(0);
  const [showErrors, setShowErrors] = useState(true);

  const validRows = MOCK_PREVIEW.filter(r => r.valid);
  const invalidRows = MOCK_PREVIEW.filter(r => !r.valid);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setStage("uploading");
      let p = 0;
      const interval = setInterval(() => {
        p += 20;
        setProgress(p);
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setStage("preview"), 300);
        }
      }, 200);
    }
  };

  const handleImport = () => {
    setStage("importing");
    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setStage("done"), 300);
      }
    }, 150);
  };

  const reset = () => {
    setStage("idle");
    setFileName("");
    setProgress(0);
    setShowErrors(true);
  };

  return (
    <div className="space-y-5">
      {/* Header Actions */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h2 className="font-bold text-gray-800 mb-1">Upload Past Grades</h2>
        <p className="text-gray-500 text-sm mb-5">Download the official Excel template, fill in student grades, then upload for automatic processing.</p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-xl text-sm font-medium transition shadow-sm">
            <Download size={16} />
            Download Official Excel Template
          </button>
          <div className="text-gray-400 text-xs flex items-center gap-1">
            <Info size={12} />
            Template includes: LRN, Name, Grade Level, 8 Subject columns, Average formula
          </div>
        </div>
      </div>

      {/* Steps guide */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {["Download Template", "Fill in Grades", "Upload Excel File", "Confirm Import"].map((step, i) => (
          <div key={step} className={`bg-white rounded-xl border p-4 text-center ${
            (stage === "idle" && i === 0) || (stage === "preview" && i === 2) || (stage === "done" && i === 3)
              ? "border-green-300 bg-green-50"
              : "border-gray-200"
          }`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold ${
              (stage !== "idle" && i < 2) || (stage === "done")
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-500"
            }`}>
              {(stage !== "idle" && i < 2) || stage === "done" ? "✓" : i + 1}
            </div>
            <p className="text-xs font-medium text-gray-700">{step}</p>
          </div>
        ))}
      </div>

      {/* Upload Area */}
      {stage === "idle" && (
        <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-10 text-center hover:border-green-400 hover:bg-green-50 transition-all">
          <FileSpreadsheet size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="font-semibold text-gray-600 mb-1">Upload Excel File</p>
          <p className="text-gray-400 text-sm mb-4">Drag & drop or click to browse · .xlsx, .xls formats</p>
          <label className="cursor-pointer">
            <input type="file" accept=".xlsx,.xls" onChange={handleFileSelect} className="hidden" />
            <span className="bg-green-700 hover:bg-green-800 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition inline-flex items-center gap-2">
              <Upload size={16} />
              Choose File
            </span>
          </label>
        </div>
      )}

      {/* Uploading */}
      {stage === "uploading" && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
          <FileSpreadsheet size={32} className="text-green-600 mx-auto mb-3" />
          <p className="font-semibold text-gray-700 mb-1">Processing: {fileName}</p>
          <p className="text-gray-400 text-sm mb-4">Validating data format and checking for errors...</p>
          <div className="w-full bg-gray-100 rounded-full h-2 max-w-sm mx-auto">
            <div className="bg-green-600 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-2">{progress}%</p>
        </div>
      )}

      {/* Preview */}
      {stage === "preview" && (
        <div className="space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
              <p className="text-2xl font-black text-green-700">{MOCK_PREVIEW.length}</p>
              <p className="text-xs text-gray-500 mt-0.5">Total Records</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
              <p className="text-2xl font-black text-emerald-700">{validRows.length}</p>
              <p className="text-xs text-gray-500 mt-0.5">Valid Records</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
              <p className="text-2xl font-black text-red-600">{invalidRows.length}</p>
              <p className="text-xs text-gray-500 mt-0.5">Errors Found</p>
            </div>
          </div>

          {/* Error panel */}
          {invalidRows.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertTriangle size={16} />
                  <span className="font-semibold text-sm">{invalidRows.length} Error(s) Found – These rows will be skipped</span>
                </div>
                <button onClick={() => setShowErrors(!showErrors)} className="text-red-400 hover:text-red-600 text-xs underline">
                  {showErrors ? "Hide" : "Show"} errors
                </button>
              </div>
              {showErrors && (
                <div className="space-y-1.5 mt-2">
                  {invalidRows.map(r => (
                    <div key={r.row} className="flex items-start gap-2 text-xs text-red-600">
                      <span className="font-bold">Row {r.row}:</span>
                      <span>{r.name} — {r.error}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Preview table */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">Validation Preview</h3>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1 text-green-600"><span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span> Valid</span>
                <span className="flex items-center gap-1 text-red-500"><span className="w-2 h-2 bg-red-400 rounded-full inline-block"></span> Error</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["Row", "LRN", "Name", "Grade", "Math", "English", "Science", "Filipino", "AP", "MAPEH", "TLE", "Values", "Average", "Section", "Status"].map(h => (
                      <th key={h} className="text-left px-3 py-2.5 text-gray-500 font-medium uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {MOCK_PREVIEW.map(row => {
                    const sec = getSectionLabel(row.avg);
                    return (
                      <tr key={row.row} className={row.valid ? "hover:bg-gray-50" : "bg-red-50 hover:bg-red-100"}>
                        <td className="px-3 py-2.5 text-gray-500">{row.row}</td>
                        <td className={`px-3 py-2.5 font-mono ${!row.valid && row.error?.includes("LRN") ? "text-red-600 font-bold" : "text-gray-600"}`}>{row.lrn}</td>
                        <td className="px-3 py-2.5 font-medium text-gray-800 whitespace-nowrap">{row.name}</td>
                        <td className="px-3 py-2.5 text-gray-600">{row.grade}</td>
                        {[row.math, row.english, row.science, row.filipino, row.ap, row.mapeh, row.tle, row.values].map((v, i) => (
                          <td key={i} className={`px-3 py-2.5 text-center ${v > 100 ? "text-red-600 font-bold" : "text-gray-600"}`}>{v}</td>
                        ))}
                        <td className={`px-3 py-2.5 text-center font-bold ${row.valid ? "text-green-700" : "text-red-600"}`}>{row.avg}</td>
                        <td className="px-3 py-2.5">
                          {row.valid ? (
                            <span className={`px-1.5 py-0.5 rounded-full text-xs font-medium ${sec.color}`}>{sec.label}</span>
                          ) : <span className="text-gray-300">—</span>}
                        </td>
                        <td className="px-3 py-2.5">
                          {row.valid
                            ? <span className="text-green-600 font-medium">✓ Valid</span>
                            : <span className="text-red-500 font-medium">✗ Error</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={reset} className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition">
              <X size={14} /> Cancel
            </button>
            <button onClick={handleImport} className="flex-1 flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition shadow-sm">
              <Upload size={14} />
              Confirm Import ({validRows.length} valid records · {invalidRows.length} skipped)
            </button>
          </div>
        </div>
      )}

      {/* Importing */}
      {stage === "importing" && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
          <div className="w-14 h-14 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="font-semibold text-gray-700 mb-1">Importing grades and computing averages...</p>
          <p className="text-gray-400 text-sm mb-4">Assigning sections based on computed averages</p>
          <div className="w-full bg-gray-100 rounded-full h-2 max-w-sm mx-auto">
            <div className="bg-green-600 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-2">{progress}%</p>
        </div>
      )}

      {/* Done */}
      {stage === "done" && (
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-green-300 shadow-sm p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <h3 className="font-bold text-gray-800 mb-1">Import Successful!</h3>
            <p className="text-gray-500 text-sm">{validRows.length} student grade records imported and sections auto-assigned</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800">Automatic Section Assignment Results</h3>
              <p className="text-gray-400 text-xs mt-0.5">Based on computed averages after import</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["Name", "LRN", "Grade", "Average", "Assigned Section"].map(h => (
                      <th key={h} className="text-left px-6 py-3 text-gray-500 text-xs font-medium uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {validRows.map(row => {
                    const sec = getSectionLabel(row.avg);
                    return (
                      <tr key={row.row} className="hover:bg-gray-50">
                        <td className="px-6 py-3.5 font-medium text-gray-800">{row.name}</td>
                        <td className="px-6 py-3.5 font-mono text-xs text-gray-500">{row.lrn}</td>
                        <td className="px-6 py-3.5 text-gray-600">Grade {row.grade}</td>
                        <td className="px-6 py-3.5 font-bold text-green-700">{row.avg}</td>
                        <td className="px-6 py-3.5">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${sec.color}`}>{sec.label}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <button onClick={reset} className="bg-green-700 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-green-800 transition text-sm">
            Upload Another File
          </button>
        </div>
      )}
    </div>
  );
}
