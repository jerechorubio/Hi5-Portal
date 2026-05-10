import React, { useState } from "react";
import { Users, Layers, Search, Eye, Printer } from "lucide-react";
import { SAMPLE_SECTIONS, SAMPLE_STUDENTS } from "../../data/sampleData";
import { useNavigate } from "react-router";

const gradeColors: Record<number, string> = {
  7: "bg-green-100 text-green-700",
  8: "bg-emerald-100 text-emerald-700",
  9: "bg-teal-100 text-teal-700",
  10: "bg-cyan-100 text-cyan-700",
  11: "bg-blue-100 text-blue-700",
  12: "bg-indigo-100 text-indigo-700",
};

const sectionBadge = (name: string): string => {
  if (name.includes("Star")) return "bg-yellow-100 text-yellow-700 border border-yellow-300";
  if (name.includes("Gold")) return "bg-amber-100 text-amber-700 border border-amber-300";
  if (name.includes("Silver")) return "bg-gray-100 text-gray-700 border border-gray-300";
  if (name.includes("Regular")) return "bg-blue-100 text-blue-700 border border-blue-300";
  return "bg-purple-100 text-purple-700 border border-purple-300";
};

export function SectionManagement() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filterGrade, setFilterGrade] = useState<string>("All");
  const [selectedSection, setSelectedSection] = useState<typeof SAMPLE_SECTIONS[0] | null>(null);

  const filtered = SAMPLE_SECTIONS.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.adviser.toLowerCase().includes(search.toLowerCase());
    const matchGrade = filterGrade === "All" || s.gradeLevel === parseInt(filterGrade);
    return matchSearch && matchGrade;
  });

  const sectionStudents = selectedSection
    ? SAMPLE_STUDENTS.filter(s => `${s.grade}-${s.section}` === selectedSection.name || (s.grade === selectedSection.gradeLevel && s.section === selectedSection.name.split("-")[1]))
    : [];

  const totalStudents = SAMPLE_SECTIONS.reduce((a, s) => a + s.current, 0);
  const totalCap = SAMPLE_SECTIONS.reduce((a, s) => a + s.capacity, 0);

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
            <Layers size={20} className="text-green-700" />
          </div>
          <div>
            <h2 className="font-bold text-gray-800">Section Management</h2>
            <p className="text-gray-500 text-sm">View and manage all sections across grade levels</p>
          </div>
        </div>
      </div>
      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-green-200 p-4 shadow-sm">
          <p className="text-gray-500 text-xs mb-1">Total Sections</p>
          <p className="text-2xl font-bold text-green-700">{SAMPLE_SECTIONS.length}</p>
          <p className="text-gray-400 text-xs mt-0.5">Across Grade 7–12</p>
        </div>
        <div className="bg-white rounded-xl border border-emerald-200 p-4 shadow-sm">
          <p className="text-gray-500 text-xs mb-1">Total Enrolled</p>
          <p className="text-2xl font-bold text-emerald-700">{totalStudents}</p>
          <p className="text-gray-400 text-xs mt-0.5">Out of {totalCap} capacity</p>
        </div>
        <div className="bg-white rounded-xl border border-teal-200 p-4 shadow-sm">
          <p className="text-gray-500 text-xs mb-1">Overall Occupancy</p>
          <p className="text-2xl font-bold text-teal-700">{Math.round((totalStudents / totalCap) * 100)}%</p>
          <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
            <div className="bg-teal-500 h-1.5 rounded-full" style={{ width: `${Math.round((totalStudents / totalCap) * 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search section or adviser..."
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <select
          value={filterGrade}
          onChange={e => setFilterGrade(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="All">All Grade Levels</option>
          {[7,8,9,10,11,12].map(g => <option key={g} value={g}>Grade {g}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Section List</h3>
          <p className="text-gray-400 text-xs mt-0.5">{filtered.length} section(s) shown</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Section Name", "Grade Level", "Adviser", "Capacity", "Enrolled", "Available", "Occupancy", "Actions"].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-gray-500 text-xs font-medium uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(sec => {
                const pct = Math.round((sec.current / sec.capacity) * 100);
                const avail = sec.capacity - sec.current;
                return (
                  <tr key={sec.name} className="hover:bg-gray-50 transition">
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-lg text-sm font-bold ${sectionBadge(sec.name)}`}>
                        {sec.name}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${gradeColors[sec.gradeLevel]}`}>
                        Grade {sec.gradeLevel}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-gray-600 text-sm">{sec.adviser}</td>
                    <td className="px-5 py-4 font-medium text-gray-700">{sec.capacity}</td>
                    <td className="px-5 py-4">
                      <span className="font-bold text-gray-800">{sec.current}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`font-medium ${avail <= 3 ? "text-red-600" : avail <= 8 ? "text-orange-500" : "text-green-600"}`}>
                        {avail}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5 min-w-[60px]">
                          <div
                            className={`h-1.5 rounded-full ${pct >= 95 ? "bg-red-500" : pct >= 85 ? "bg-orange-400" : "bg-green-500"}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500 w-8">{pct}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => setSelectedSection(sec)}
                        className="flex items-center gap-1 text-green-600 hover:text-green-800 text-xs font-medium hover:underline"
                      >
                        <Eye size={12} /> View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section Detail Modal */}
      {selectedSection && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
              <div>
                <h3 className="font-bold text-gray-800 text-lg">{selectedSection.name}</h3>
                <p className="text-gray-500 text-sm">Grade {selectedSection.gradeLevel} · Adviser: {selectedSection.adviser}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 bg-green-700 hover:bg-green-800 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                >
                  <Printer size={13} /> Print Class List
                </button>
                <button onClick={() => setSelectedSection(null)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400">✕</button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-center">
                  <p className="text-xl font-black text-green-700">{selectedSection.current}</p>
                  <p className="text-xs text-gray-500">Enrolled</p>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-center">
                  <p className="text-xl font-black text-gray-700">{selectedSection.capacity}</p>
                  <p className="text-xs text-gray-500">Capacity</p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center">
                  <p className="text-xl font-black text-blue-700">{selectedSection.capacity - selectedSection.current}</p>
                  <p className="text-xs text-gray-500">Slots Left</p>
                </div>
              </div>

              <h4 className="font-semibold text-gray-700 text-sm mb-3">Student List (Sample)</h4>
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-2.5 text-xs text-gray-500 font-medium">Name</th>
                    <th className="text-left px-4 py-2.5 text-xs text-gray-500 font-medium">ID</th>
                    <th className="text-left px-4 py-2.5 text-xs text-gray-500 font-medium">Sex</th>
                    <th className="text-left px-4 py-2.5 text-xs text-gray-500 font-medium">Average</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {SAMPLE_STUDENTS
                    .filter(s => s.grade === selectedSection.gradeLevel)
                    .slice(0, 5)
                    .map(s => (
                      <tr key={s.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2.5 font-medium text-gray-800">{s.name}</td>
                        <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{s.id}</td>
                        <td className="px-4 py-2.5 text-gray-600">{s.sex}</td>
                        <td className="px-4 py-2.5 font-bold text-green-700">{s.average ?? "—"}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
