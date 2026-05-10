import React, { useState } from "react";
import { FileSpreadsheet, CheckCircle, Clock, Lock, Eye, Download, Filter, Search } from "lucide-react";

interface GradeDocument {
  id: string;
  fileName: string;
  section: string;
  subject: string;
  quarter: string;
  submittedAt: string;
  status: "Locked" | "Submitted" | "Pending";
  studentCount: number;
  average: number;
}

const DOCUMENTS: GradeDocument[] = [
  { id: "DOC-001", fileName: "7-Star_Mathematics_Q3_2026.xlsx", section: "7-Star", subject: "Mathematics", quarter: "Q3", submittedAt: "Feb 22, 2026 10:14 AM", status: "Locked", studentCount: 48, average: 91.4 },
  { id: "DOC-002", fileName: "7-Star_English_Q3_2026.xlsx", section: "7-Star", subject: "English", quarter: "Q3", submittedAt: "Feb 22, 2026 10:30 AM", status: "Locked", studentCount: 48, average: 88.7 },
  { id: "DOC-003", fileName: "7-Gold_Mathematics_Q3_2026.xlsx", section: "7-Gold", subject: "Mathematics", quarter: "Q3", submittedAt: "Feb 21, 2026 03:15 PM", status: "Submitted", studentCount: 45, average: 84.2 },
  { id: "DOC-004", fileName: "7-Gold_Science_Q3_2026.xlsx", section: "7-Gold", subject: "Science", quarter: "Q3", submittedAt: "Feb 21, 2026 03:45 PM", status: "Submitted", studentCount: 45, average: 82.9 },
  { id: "DOC-005", fileName: "7-Star_Mathematics_Q2_2026.xlsx", section: "7-Star", subject: "Mathematics", quarter: "Q2", submittedAt: "Nov 15, 2025 09:00 AM", status: "Locked", studentCount: 48, average: 90.1 },
  { id: "DOC-006", fileName: "7-Star_English_Q2_2026.xlsx", section: "7-Star", subject: "English", quarter: "Q2", submittedAt: "Nov 15, 2025 09:20 AM", status: "Locked", studentCount: 48, average: 87.5 },
  { id: "DOC-007", fileName: "7-Silver_Filipino_Q3_2026.xlsx", section: "7-Silver", subject: "Filipino", quarter: "Q3", submittedAt: "—", status: "Pending", studentCount: 0, average: 0 },
];

const STATUS_STYLE: Record<string, string> = {
  Locked: "bg-blue-100 text-blue-700 border-blue-200",
  Submitted: "bg-green-100 text-green-700 border-green-200",
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
};

const STATUS_ICON: Record<string, React.ReactNode> = {
  Locked: <Lock size={11} />,
  Submitted: <CheckCircle size={11} />,
  Pending: <Clock size={11} />,
};

export function DocumentManagement() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [filterQuarter, setFilterQuarter] = useState<string>("All");

  const filtered = DOCUMENTS.filter(d => {
    const matchSearch = d.fileName.toLowerCase().includes(search.toLowerCase()) ||
      d.section.toLowerCase().includes(search.toLowerCase()) ||
      d.subject.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || d.status === filterStatus;
    const matchQ = filterQuarter === "All" || d.quarter === filterQuarter;
    return matchSearch && matchStatus && matchQ;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
            <FileSpreadsheet size={20} className="text-emerald-700" />
          </div>
          <div>
            <h2 className="font-bold text-gray-800">Document Management</h2>
            <p className="text-gray-500 text-sm">View and track all your submitted grade files and their submission status</p>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Locked", count: DOCUMENTS.filter(d => d.status === "Locked").length, color: "border-blue-100", text: "text-blue-700" },
          { label: "Submitted", count: DOCUMENTS.filter(d => d.status === "Submitted").length, color: "border-green-100", text: "text-green-700" },
          { label: "Pending", count: DOCUMENTS.filter(d => d.status === "Pending").length, color: "border-amber-100", text: "text-amber-700" },
        ].map(s => (
          <div key={s.label} className={`bg-white rounded-xl border ${s.color} p-4 shadow-sm`}>
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.text}`}>{s.count}</p>
            <p className="text-xs text-gray-400 mt-0.5">grade file(s)</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by filename, section, or subject..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
        </div>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400">
          <option value="All">All Status</option>
          <option>Locked</option>
          <option>Submitted</option>
          <option>Pending</option>
        </select>
        <select value={filterQuarter} onChange={e => setFilterQuarter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400">
          <option value="All">All Quarters</option>
          <option>Q1</option>
          <option>Q2</option>
          <option>Q3</option>
          <option>Q4</option>
        </select>
      </div>

      {/* Documents table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800 text-sm">Grade Submission Records</h3>
          <span className="text-xs text-gray-400">{filtered.length} file(s)</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["File Name", "Section", "Subject", "Quarter", "Students", "Avg.", "Submitted At", "Status", "Action"].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(doc => (
                <tr key={doc.id} className="hover:bg-gray-50/60">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet size={14} className="text-emerald-500 flex-shrink-0" />
                      <span className="text-xs font-mono text-gray-700 truncate max-w-[180px]">{doc.fileName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-gray-600 text-xs">{doc.section}</td>
                  <td className="px-5 py-3 text-gray-600 text-xs">{doc.subject}</td>
                  <td className="px-5 py-3">
                    <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded font-medium">{doc.quarter}</span>
                  </td>
                  <td className="px-5 py-3 text-gray-600 text-xs">{doc.studentCount > 0 ? doc.studentCount : "—"}</td>
                  <td className="px-5 py-3 font-bold text-emerald-700 text-xs">{doc.average > 0 ? doc.average.toFixed(1) : "—"}</td>
                  <td className="px-5 py-3 text-gray-400 text-xs whitespace-nowrap">{doc.submittedAt}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${STATUS_STYLE[doc.status]}`}>
                      {STATUS_ICON[doc.status]}{doc.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    {doc.status !== "Pending" && (
                      <div className="flex gap-1.5">
                        <button className="text-blue-500 hover:text-blue-700 p-1 hover:bg-blue-50 rounded transition" title="View"><Eye size={13} /></button>
                        <button className="text-emerald-500 hover:text-emerald-700 p-1 hover:bg-emerald-50 rounded transition" title="Download"><Download size={13} /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 bg-gray-50 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            <strong className="text-blue-600">Locked</strong> — grades are finalized and cannot be edited. &nbsp;
            <strong className="text-green-600">Submitted</strong> — uploaded and awaiting lock. &nbsp;
            <strong className="text-amber-600">Pending</strong> — not yet submitted.
          </p>
        </div>
      </div>
    </div>
  );
}
