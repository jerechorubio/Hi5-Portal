import React, { useState } from "react";
import { Lock, Save, CheckCircle, Info, BookOpen, MessageSquare, Send, X } from "lucide-react";
import { SAMPLE_STUDENTS, SAMPLE_GRADES } from "../../data/sampleData";

type GradeRow = {
  subject: string;
  q1: number | "";
  q2: number | "";
  q3: number | "";
  q4: number | "";
};

const avg = (row: GradeRow): string => {
  const vals = [row.q1, row.q2, row.q3, row.q4].filter(v => v !== "") as number[];
  if (vals.length === 0) return "—";
  return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
};

const allAvg = (rows: GradeRow[]): string => {
  const avgs = rows.map(r => {
    const vals = [r.q1, r.q2, r.q3, r.q4].filter(v => v !== "") as number[];
    if (vals.length < 4) return null;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }).filter(Boolean) as number[];
  if (avgs.length === 0) return "—";
  return (avgs.reduce((a, b) => a + b, 0) / avgs.length).toFixed(2);
};

const getDescriptor = (val: string): { label: string; color: string } => {
  const n = parseFloat(val);
  if (isNaN(n)) return { label: "—", color: "text-gray-400" };
  if (n >= 90) return { label: "Outstanding", color: "text-green-600" };
  if (n >= 85) return { label: "Very Satisfactory", color: "text-blue-600" };
  if (n >= 80) return { label: "Satisfactory", color: "text-teal-600" };
  if (n >= 75) return { label: "Fairly Satisfactory", color: "text-yellow-600" };
  return { label: "Did Not Meet Expectations", color: "text-red-500" };
};

export function GradeManagement() {
  const [selectedStudent, setSelectedStudent] = useState(SAMPLE_STUDENTS[0]);
  const [selectedSection, setSelectedSection] = useState("7-Star");
  const [grades, setGrades] = useState<GradeRow[]>(
    SAMPLE_GRADES.map(g => ({ subject: g.subject, q1: g.q1, q2: g.q2, q3: g.q3, q4: g.q4 }))
  );
  const [locked, setLocked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showCorrectionModal, setShowCorrectionModal] = useState(false);
  const [correctionSubject, setCorrectionSubject] = useState("");
  const [correctionJustification, setCorrectionJustification] = useState("");
  const [correctionSubmitted, setCorrectionSubmitted] = useState(false);
  const [correctionHistory, setCorrectionHistory] = useState<{ subject: string; justification: string; date: string; status: string }[]>([
    { subject: "Mathematics", justification: "Encoding error on Q2 — student was marked 72 instead of 82.", date: "2026-04-10", status: "Approved" },
    { subject: "Science", justification: "Student submitted late output; grades need to reflect updated score.", date: "2026-04-18", status: "Pending" },
  ]);

  const updateGrade = (idx: number, field: keyof GradeRow, value: string) => {
    if (locked) return;
    const num = value === "" ? "" : Math.min(100, Math.max(0, parseInt(value) || 0));
    setGrades(g => g.map((row, i) => i === idx ? { ...row, [field]: num } : row));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setLocked(true);
    setTimeout(() => setSaved(false), 4000);
  };

  const overallAvg = allAvg(grades);
  const descriptor = getDescriptor(overallAvg);

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
          <BookOpen size={20} className="text-emerald-700" />
        </div>
        <div>
          <h2 className="font-bold text-gray-800">Grade Management</h2>
          <p className="text-gray-500 text-sm">Encode and lock quarterly grades per student per section</p>
        </div>
      </div>
      {/* Controls */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-600 mb-1">Section</label>
            <select
              value={selectedSection}
              onChange={e => setSelectedSection(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {["7-Star", "7-Gold", "8-Silver", "9-Star", "9-Gold"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-600 mb-1">Student</label>
            <select
              value={selectedStudent.id}
              onChange={e => {
                const s = SAMPLE_STUDENTS.find(st => st.id === e.target.value);
                if (s) setSelectedStudent(s);
                setLocked(false);
                setGrades(SAMPLE_GRADES.map(g => ({ subject: g.subject, q1: g.q1, q2: g.q2, q3: g.q3, q4: g.q4 })));
              }}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {SAMPLE_STUDENTS.filter(s => s.section !== "Pending").map(s => (
                <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2 sm:items-end">
            <button
              onClick={handleSave}
              disabled={locked}
              className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition disabled:opacity-50 shadow-sm"
            >
              <Save size={14} />
              Save
            </button>
            <button
              onClick={() => setLocked(!locked)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm ${locked ? "bg-orange-100 border border-orange-300 text-orange-700" : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"}`}
            >
              <Lock size={14} />
              {locked ? "Unlock Grades" : "Lock Grades"}
            </button>
            <button
              onClick={() => { setShowCorrectionModal(true); setCorrectionSubmitted(false); setCorrectionSubject(""); setCorrectionJustification(""); }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm bg-amber-50 border border-amber-300 text-amber-700 hover:bg-amber-100"
            >
              <MessageSquare size={14} />
              Grade Correction
            </button>
          </div>
        </div>
      </div>

      {saved && (
        <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-green-800 text-sm">
          <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Grades submitted and locked successfully.</p>
            <p className="text-xs text-green-700 mt-0.5">Student: <strong>{selectedStudent.name}</strong> · Section: <strong>{selectedStudent.grade}–{selectedStudent.section}</strong> · Grades are now locked and visible to the Registrar.</p>
          </div>
        </div>
      )}

      {locked && (
        <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 text-orange-800 text-sm">
          <Lock size={16} className="text-orange-600" />
          Grades are locked. Click "Unlock Grades" to make changes.
        </div>
      )}

      {/* Student info bar */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center">
            <span className="font-bold text-green-800">{selectedStudent.name.charAt(0)}</span>
          </div>
          <div>
            <p className="font-bold text-gray-800">{selectedStudent.name}</p>
            <p className="text-gray-500 text-xs">ID: {selectedStudent.id} · LRN: {selectedStudent.lrn} · Grade {selectedStudent.grade} – {selectedStudent.section}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">Overall Average</p>
          <p className={`text-xl font-black ${descriptor.color}`}>{overallAvg}</p>
          <p className={`text-xs font-medium ${descriptor.color}`}>{descriptor.label}</p>
        </div>
      </div>

      {/* Grade Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Grade Encoding Sheet</h3>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Info size={12} />
            Averages update in real-time as you type
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-6 py-3 text-gray-600 text-xs font-semibold uppercase tracking-wider w-48">Subject</th>
                {["Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"].map(q => (
                  <th key={q} className="text-center px-4 py-3 text-gray-600 text-xs font-semibold uppercase tracking-wider">{q}</th>
                ))}
                <th className="text-center px-4 py-3 text-gray-600 text-xs font-semibold uppercase tracking-wider">Final Average</th>
                <th className="text-center px-4 py-3 text-gray-600 text-xs font-semibold uppercase tracking-wider">Descriptor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {grades.map((row, idx) => {
                const rowAvg = avg(row);
                const rowDesc = getDescriptor(rowAvg);
                return (
                  <tr key={row.subject} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-3.5 font-medium text-gray-800">{row.subject}</td>
                    {(["q1", "q2", "q3", "q4"] as const).map(q => (
                      <td key={q} className="px-4 py-3.5 text-center">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={row[q]}
                          onChange={e => updateGrade(idx, q, e.target.value)}
                          disabled={locked}
                          className={`w-16 text-center border rounded-lg px-2 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-green-400 transition ${
                            locked
                              ? "bg-gray-50 border-gray-200 text-gray-500 cursor-not-allowed"
                              : "border-gray-300 hover:border-green-300 focus:border-green-400"
                          }`}
                        />
                      </td>
                    ))}
                    <td className="px-4 py-3.5 text-center">
                      <span className={`font-bold text-base ${rowDesc.color}`}>{rowAvg}</span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <span className={`text-xs font-medium ${rowDesc.color}`}>{rowDesc.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-green-50 border-t-2 border-green-200">
                <td className="px-6 py-4 font-bold text-gray-800">GENERAL AVERAGE</td>
                <td colSpan={4} className="px-4 py-4 text-center text-gray-400 text-xs italic">Computed from all subject averages</td>
                <td className="px-4 py-4 text-center">
                  <span className={`text-2xl font-black ${descriptor.color}`}>{overallAvg}</span>
                </td>
                <td className="px-4 py-4 text-center">
                  <span className={`text-sm font-bold ${descriptor.color}`}>{descriptor.label}</span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      {/* Grade Correction Request History */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare size={16} className="text-amber-600" />
            <h3 className="font-semibold text-gray-800">Grade Correction Requests</h3>
          </div>
          <span className="text-xs text-gray-400">Submitted correction requests for this student</span>
        </div>
        {correctionHistory.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-400 text-sm">No correction requests submitted yet.</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {correctionHistory.map((c, i) => (
              <div key={i} className="px-6 py-4 flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{c.subject}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{c.justification}</p>
                  <p className="text-xs text-gray-400 mt-1">Submitted: {c.date}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                  c.status === "Approved" ? "bg-green-100 text-green-700" :
                  c.status === "Rejected" ? "bg-red-100 text-red-700" :
                  "bg-amber-100 text-amber-700"
                }`}>{c.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Grade Correction Request Modal */}
      {showCorrectionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center">
                  <MessageSquare size={18} className="text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Grade Correction Request</h3>
                  <p className="text-xs text-gray-500">Justification is required for all correction requests</p>
                </div>
              </div>
              <button onClick={() => setShowCorrectionModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400">
                <X size={16} />
              </button>
            </div>

            {correctionSubmitted ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <p className="font-bold text-gray-800 mb-1">Request Submitted</p>
                <p className="text-sm text-gray-500 mb-4">Your correction request for <strong>{correctionSubject}</strong> has been forwarded to the Registrar for review.</p>
                <button onClick={() => setShowCorrectionModal(false)} className="bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-green-800 transition">Close</button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Student</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 font-medium">{selectedStudent.name} — {selectedStudent.id}</div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Subject *</label>
                  <select
                    value={correctionSubject}
                    onChange={e => setCorrectionSubject(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="">— Select subject —</option>
                    {grades.map(g => <option key={g.subject} value={g.subject}>{g.subject}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Justification *</label>
                  <textarea
                    value={correctionJustification}
                    onChange={e => setCorrectionJustification(e.target.value)}
                    rows={4}
                    placeholder="Provide a clear reason for the correction (e.g., encoding error, late submission acceptance, system error)..."
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">{correctionJustification.length}/500 characters</p>
                </div>
                <div className="flex gap-3 pt-1">
                  <button onClick={() => setShowCorrectionModal(false)} className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition">Cancel</button>
                  <button
                    disabled={!correctionSubject || correctionJustification.trim().length < 10}
                    onClick={() => {
                      setCorrectionHistory(prev => [
                        { subject: correctionSubject, justification: correctionJustification, date: new Date().toISOString().split("T")[0], status: "Pending" },
                        ...prev,
                      ]);
                      setCorrectionSubmitted(true);
                    }}
                    className="flex-1 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2"
                  >
                    <Send size={14} /> Submit Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
