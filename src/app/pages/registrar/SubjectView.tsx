import React, { useState } from "react";
import { BookOpen, Eye } from "lucide-react";

interface Subject {
  id: number;
  name: string;
  gradeLevel: number;
  hoursPerWeek: number;
  type: "Core" | "Applied" | "Specialized";
}

const SUBJECTS: Subject[] = [
  { id: 1, name: "Filipino", gradeLevel: 7, hoursPerWeek: 4, type: "Core" },
  { id: 2, name: "English", gradeLevel: 7, hoursPerWeek: 4, type: "Core" },
  { id: 3, name: "Mathematics", gradeLevel: 7, hoursPerWeek: 4, type: "Core" },
  { id: 4, name: "Science", gradeLevel: 7, hoursPerWeek: 4, type: "Core" },
  { id: 5, name: "Araling Panlipunan", gradeLevel: 7, hoursPerWeek: 3, type: "Core" },
  { id: 6, name: "MAPEH", gradeLevel: 7, hoursPerWeek: 3, type: "Core" },
  { id: 7, name: "TLE/EPP", gradeLevel: 7, hoursPerWeek: 3, type: "Applied" },
  { id: 8, name: "Values Education", gradeLevel: 7, hoursPerWeek: 2, type: "Core" },
  { id: 9, name: "ESP", gradeLevel: 7, hoursPerWeek: 2, type: "Core" },
  { id: 10, name: "Filipino", gradeLevel: 8, hoursPerWeek: 4, type: "Core" },
  { id: 11, name: "English", gradeLevel: 8, hoursPerWeek: 4, type: "Core" },
  { id: 12, name: "Mathematics", gradeLevel: 8, hoursPerWeek: 4, type: "Core" },
  { id: 13, name: "Science", gradeLevel: 8, hoursPerWeek: 4, type: "Core" },
  { id: 14, name: "Araling Panlipunan", gradeLevel: 8, hoursPerWeek: 3, type: "Core" },
  { id: 15, name: "MAPEH", gradeLevel: 8, hoursPerWeek: 3, type: "Core" },
  { id: 16, name: "TLE/EPP", gradeLevel: 8, hoursPerWeek: 3, type: "Applied" },
  { id: 17, name: "Values Education", gradeLevel: 8, hoursPerWeek: 2, type: "Core" },
  { id: 18, name: "ESP", gradeLevel: 8, hoursPerWeek: 2, type: "Core" },
];

const TYPE_COLORS: Record<string, string> = {
  Core: "bg-blue-100 text-blue-700 border-blue-200",
  Applied: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Specialized: "bg-violet-100 text-violet-700 border-violet-200",
};

export function SubjectView() {
  const [filterGrade, setFilterGrade] = useState<number | "All">("All");

  const filtered = SUBJECTS.filter(s => filterGrade === "All" || s.gradeLevel === filterGrade);
  const byGrade = [7, 8, 9, 10, 11, 12]
    .map(g => ({ grade: g, subjects: filtered.filter(s => s.gradeLevel === g) }))
    .filter(g => g.subjects.length > 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
            <BookOpen size={20} className="text-indigo-700" />
          </div>
          <div>
            <h2 className="font-bold text-gray-800">Subject Directory</h2>
            <p className="text-gray-500 text-sm">View-only reference of subjects per grade level configured by the Administrator</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
          <Eye size={14} className="text-amber-600" />
          <span className="text-amber-700 text-xs font-semibold">View Only</span>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-indigo-100 p-4 shadow-sm">
          <p className="text-xs text-gray-500 mb-1">Total Subjects</p>
          <p className="text-2xl font-bold text-indigo-700">{SUBJECTS.length}</p>
        </div>
        {["Core", "Applied", "Specialized"].map(t => (
          <div key={t} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <p className="text-xs text-gray-500 mb-1">{t}</p>
            <p className="text-2xl font-bold text-gray-700">{SUBJECTS.filter(s => s.type === t).length}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-sm text-gray-600 font-medium">Filter by Grade:</span>
        {(["All", 7, 8, 9, 10, 11, 12] as (number | "All")[]).map(g => (
          <button key={g} onClick={() => setFilterGrade(g)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              filterGrade === g ? "bg-indigo-700 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}>
            {g === "All" ? "All Grades" : `Grade ${g}`}
          </button>
        ))}
      </div>

      {/* Subject tables */}
      {byGrade.map(({ grade, subjects: gradeSubs }) => (
        <div key={grade} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-full">Grade {grade}</span>
              <span className="text-xs text-gray-500">{gradeSubs.length} subject(s)</span>
            </div>
            <span className="text-xs text-gray-400">{gradeSubs.reduce((a, s) => a + s.hoursPerWeek, 0)} hrs/week total</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {["Subject Name", "Type", "Hrs/Week"].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {gradeSubs.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50/60">
                    <td className="px-5 py-3 font-medium text-gray-800">{s.name}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${TYPE_COLORS[s.type]}`}>{s.type}</span>
                    </td>
                    <td className="px-5 py-3 text-gray-600">{s.hoursPerWeek} hrs</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {byGrade.length === 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
          <BookOpen size={32} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">No subjects found for the selected grade level.</p>
        </div>
      )}
    </div>
  );
}
