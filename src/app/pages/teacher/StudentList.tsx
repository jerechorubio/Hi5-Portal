import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { Search, Eye, Users, Filter } from "lucide-react";
import { SAMPLE_STUDENTS } from "../../data/sampleData";

const sectionBadge = (section: string): string => {
  if (section === "Star") return "bg-yellow-100 text-yellow-700";
  if (section === "Gold") return "bg-amber-100 text-amber-700";
  if (section === "Silver") return "bg-gray-100 text-gray-700";
  if (section === "Regular") return "bg-blue-100 text-blue-700";
  return "bg-purple-100 text-purple-700";
};

// Teacher sees students across their assigned sections (all enrolled students for demo)
const MY_STUDENTS = SAMPLE_STUDENTS.filter(s => s.status === "Enrolled");

export function StudentList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [gradeFilter, setGradeFilter] = useState<string>("All");
  const [sectionFilter, setSectionFilter] = useState<string>("All");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const suggestions = search.length >= 1
    ? MY_STUDENTS.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.lrn.includes(search) || s.id.includes(search)
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node))
        setShowSuggestions(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const grades = ["All", ...Array.from(new Set(MY_STUDENTS.map(s => String(s.grade)))).sort()];
  const sections = ["All", ...Array.from(new Set(MY_STUDENTS.map(s => s.section)))];

  const filtered = MY_STUDENTS.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.lrn.includes(search) || s.id.includes(search);
    const matchGrade = gradeFilter === "All" || String(s.grade) === gradeFilter;
    const matchSection = sectionFilter === "All" || s.section === sectionFilter;
    return matchSearch && matchGrade && matchSection;
  });

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center">
            <Users size={18} className="text-emerald-700" />
          </div>
          <div>
            <h2 className="font-bold text-gray-800">My Students</h2>
            <p className="text-gray-500 text-sm">View profiles of students in your assigned sections.</p>
          </div>
        </div>
        <div className="mt-4 space-y-3">
          <div className="relative" ref={searchRef}>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text" value={search}
              onChange={e => { setSearch(e.target.value); setShowSuggestions(true); }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search by name, LRN, or Student ID..."
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                {suggestions.map(s => (
                  <button key={s.id} type="button"
                    onClick={() => { setSearch(s.name); setShowSuggestions(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-emerald-50 transition text-left border-b border-gray-50 last:border-0">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-xs font-bold flex-shrink-0">{s.name.charAt(0)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{s.name}</p>
                      <p className="text-xs text-gray-400">LRN: {s.lrn} · Grade {s.grade}</p>
                    </div>
                    <span className="text-xs text-emerald-500">Select →</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              <Filter size={13} className="text-gray-400" />
              <span className="text-xs text-gray-500">Filter:</span>
            </div>
            <select value={gradeFilter} onChange={e => setGradeFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-600 focus:outline-none focus:ring-1 focus:ring-emerald-400">
              {grades.map(g => <option key={g} value={g}>{g === "All" ? "All Grades" : `Grade ${g}`}</option>)}
            </select>
            <select value={sectionFilter} onChange={e => setSectionFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-600 focus:outline-none focus:ring-1 focus:ring-emerald-400">
              {sections.map(s => <option key={s} value={s}>{s === "All" ? "All Sections" : s}</option>)}
            </select>
            {(gradeFilter !== "All" || sectionFilter !== "All" || search) && (
              <button onClick={() => { setGradeFilter("All"); setSectionFilter("All"); setSearch(""); }}
                className="text-xs text-red-500 hover:text-red-700 underline">Clear filters</button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">Students ({filtered.length}{filtered.length !== MY_STUDENTS.length ? ` of ${MY_STUDENTS.length}` : ""})</p>
          <span className="text-xs text-gray-400">Your assigned sections</span>
        </div>
        {filtered.length === 0 ? (
          <div className="p-10 text-center">
            <Users size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm font-medium">No students found</p>
            <p className="text-gray-400 text-xs mt-1">Try a different search term</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Student", "LRN", "Grade & Section", "Sex", "Average", "Action"].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50 transition">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-xs font-bold flex-shrink-0">
                          {s.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-800">{s.name}</p>
                          <p className="text-xs text-gray-400">{s.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">{s.lrn}</td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm text-gray-700">Grade {s.grade}</span>
                      <span className={`ml-2 text-xs font-semibold px-2 py-0.5 rounded-full ${sectionBadge(s.section)}`}>{s.section}</span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">{s.sex}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-sm font-bold ${s.average !== null && s.average >= 75 ? "text-emerald-600" : "text-red-500"}`}>
                        {s.average !== null ? s.average : "N/A"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => navigate(`/student/${s.id}`)}
                        className="flex items-center gap-1.5 text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition font-medium"
                      >
                        <Eye size={13} /> View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
