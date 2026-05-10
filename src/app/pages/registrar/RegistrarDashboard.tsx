import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Users, Layers, TrendingUp, FileText, ArrowUpRight, AlertTriangle, Brain } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { ENROLLMENT_STATS, SAMPLE_SECTIONS, AT_RISK_STUDENTS } from "../../data/sampleData";

const sectionPopData = [
  { name: "7-Star", value: 42 },
  { name: "7-Gold", value: 40 },
  { name: "8-Star", value: 43 },
  { name: "9-Star", value: 48 },
  { name: "11-Star", value: 49 },
];

const classifData = [
  { name: "4Ps", value: 142, color: "#16a34a" },
  { name: "PWD", value: 38, color: "#2563eb" },
  { name: "Transferee", value: 24, color: "#9333ea" },
  { name: "Non-Reader", value: 11, color: "#ef4444" },
  { name: "Regular", value: 328, color: "#6b7280" },
];


export function RegistrarDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 750); return () => clearTimeout(t); }, []);

  const totalEnrolled = ENROLLMENT_STATS.reduce((a, s) => a + s.enrolled, 0);
  const promotionRate = 94.2;

  if (loading) return (
    <div className="space-y-5 animate-pulse">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => <div key={i} className="h-20 bg-gray-200 rounded-xl" />)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 h-64 bg-gray-200 rounded-xl" />
        <div className="h-64 bg-gray-200 rounded-xl" />
      </div>
      <div className="h-48 bg-gray-200 rounded-xl" />
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {ENROLLMENT_STATS.map(stat => (
          <div key={stat.grade} className="bg-white rounded-xl border border-green-100 p-4 shadow-sm">
            <p className="text-xs text-gray-500">{stat.grade}</p>
            <p className="text-xl font-bold text-green-700 mt-0.5">{stat.enrolled}</p>
            <div className="flex items-center justify-between mt-2">
              <div className="flex-1 bg-gray-100 rounded-full h-1.5 mr-2">
                <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${Math.round((stat.enrolled / stat.capacity) * 100)}%` }} />
              </div>
              <span className="text-xs text-gray-400">{Math.round((stat.enrolled / stat.capacity) * 100)}%</span>
            </div>
          </div>
        ))}
        <div className="bg-white rounded-xl border border-teal-200 p-4 shadow-sm col-span-2 lg:col-span-1">
          <p className="text-xs text-gray-500">Digital Logbook — Total Enrolled</p>
          <p className="text-2xl font-bold text-teal-700">{totalEnrolled}</p>
          <p className="text-gray-400 text-xs mt-1">SY 2025–2026</p>
        </div>
        <div className="bg-white rounded-xl border border-emerald-200 p-4 shadow-sm col-span-2 lg:col-span-1">
          <p className="text-xs text-gray-500">Promotion Rate</p>
          <p className="text-2xl font-bold text-emerald-700">{promotionRate}%</p>
          <p className="text-gray-400 text-xs mt-1">From previous school year</p>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Enrollment by grade */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4">Enrollment per Grade Level</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ENROLLMENT_STATS} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="grade" tick={{ fontSize: 10, fill: "#6b7280" }} />
              <YAxis tick={{ fontSize: 10, fill: "#6b7280" }} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "12px" }}
                formatter={(v, name) => [v, name === "enrolled" ? "Enrolled" : "Capacity"]} />
              <Bar dataKey="capacity" fill="#d1fae5" radius={[4, 4, 0, 0]} name="capacity" />
              <Bar dataKey="enrolled" fill="#16a34a" radius={[4, 4, 0, 0]} name="enrolled" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2 justify-center">
            <span className="flex items-center gap-1 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-green-600 inline-block" /> Enrolled</span>
            <span className="flex items-center gap-1 text-xs text-gray-500"><span className="w-3 h-3 rounded bg-green-100 border border-green-300 inline-block" /> Capacity</span>
          </div>
        </div>

        {/* Classification */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-2">4Ps & PWD Summary</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={classifData} cx="50%" cy="50%" outerRadius={70} dataKey="value" paddingAngle={2}>
                {classifData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {classifData.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: d.color }} />{d.name}</span>
                <span className="font-bold text-gray-700">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions – SF Generation */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">School Form Generation</h3>
          <button
            onClick={() => navigate("/registrar/forms")}
            className="text-xs text-green-700 hover:underline font-medium"
          >
            Open School Forms page →
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { code: "SF1", title: "School Form 1", desc: "School Register", color: "border-green-200 hover:border-green-400 hover:bg-green-50", iconColor: "bg-green-100 text-green-700" },
            { code: "SF5", title: "School Form 5", desc: "Report on Promotion", color: "border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50", iconColor: "bg-emerald-100 text-emerald-700" },
            { code: "SF9", title: "School Form 9", desc: "Progress Report Card", color: "border-violet-200 hover:border-violet-400 hover:bg-violet-50", iconColor: "bg-violet-100 text-violet-700" },
            { code: "SF10", title: "School Form 10", desc: "Permanent Academic Record", color: "border-teal-200 hover:border-teal-400 hover:bg-teal-50", iconColor: "bg-teal-100 text-teal-700" },
          ].map(f => (
            <button
              key={f.code}
              onClick={() => navigate("/registrar/forms")}
              className={`flex items-start gap-3 p-4 rounded-xl border-2 transition text-left ${f.color}`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${f.iconColor}`}>
                <FileText size={16} />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">{f.title}</p>
                <p className="text-gray-500 text-xs mt-0.5">{f.desc}</p>
                <p className="text-green-600 text-xs mt-2 font-medium flex items-center gap-1">
                  Generate <ArrowUpRight size={10} />
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Section Population Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Section Population (Top 5)</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={sectionPopData} layout="vertical" barSize={18}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 10, fill: "#6b7280" }} domain={[0, 55]} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#374151" }} width={55} />
            <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
            <Bar dataKey="value" fill="#16a34a" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* At-Risk Students Panel — read-only monitoring per manuscript */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-violet-100 rounded-xl flex items-center justify-center">
              <Brain size={18} className="text-violet-700" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">At-Risk Students Overview</h3>
              <p className="text-xs text-gray-500">AI-generated risk classifications from teacher-run predictions</p>
            </div>
          </div>
          <button onClick={() => navigate("/registrar/atrisk")} className="text-xs text-violet-700 hover:underline font-medium flex items-center gap-1">
            View Full Report <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
          {[
            { label: "At-Risk", count: AT_RISK_STUDENTS.filter(s => s.risk === "At-Risk").length, color: "text-red-600", bg: "bg-red-50" },
            { label: "Needs Monitoring", count: AT_RISK_STUDENTS.filter(s => s.risk === "Needs Monitoring").length, color: "text-amber-600", bg: "bg-amber-50" },
            { label: "On Track", count: AT_RISK_STUDENTS.filter(s => s.risk === "On Track").length, color: "text-green-600", bg: "bg-green-50" },
          ].map(item => (
            <div key={item.label} className={`${item.bg} px-5 py-4 text-center`}>
              <p className={`text-2xl font-bold ${item.color}`}>{item.count}</p>
              <p className="text-xs text-gray-500 mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {["Student", "Grade & Section", "Q1", "Q2", "Q3", "Risk Status", "Teacher"].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {AT_RISK_STUDENTS.filter(s => s.risk !== "On Track").slice(0, 5).map(s => (
                <tr key={s.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 text-xs font-bold flex-shrink-0">{s.name.charAt(0)}</div>
                      <span className="font-medium text-gray-800 text-xs">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600">Grade {s.grade} – {s.section}</td>
                  <td className="px-4 py-3 text-xs font-medium text-gray-700">{s.q1 ?? "—"}</td>
                  <td className="px-4 py-3 text-xs font-medium text-gray-700">{s.q2 ?? "—"}</td>
                  <td className="px-4 py-3 text-xs font-medium text-gray-700">{s.q3 ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${
                      s.risk === "At-Risk" ? "bg-red-100 text-red-700 border-red-200" : "bg-amber-100 text-amber-700 border-amber-200"
                    }`}>
                      {s.risk === "At-Risk" ? "🔴" : "🟡"} {s.risk}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">{s.teacher}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-2.5 bg-gray-50 border-t border-gray-100">
          <p className="text-xs text-gray-400">Read-only view. Intervention is managed at the teacher level. Risk predictions are generated via Linear Regression on quarterly grade trends.</p>
        </div>
      </div>

    </div>
  );
}