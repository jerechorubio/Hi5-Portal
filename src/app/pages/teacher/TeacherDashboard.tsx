import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Layers, Users, TrendingUp, UserPlus, BookOpen, Upload } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const gradeDistribution = [
  { range: "90-100", count: 48, label: "Outstanding" },
  { range: "85-89", count: 62, label: "Very Satisfactory" },
  { range: "80-84", count: 71, label: "Satisfactory" },
  { range: "75-79", count: 45, label: "Fairly Satisfactory" },
  { range: "Below 75", count: 12, label: "Did Not Meet" },
];

const genderData = [
  { name: "Male", value: 118, color: "#2563eb" },
  { name: "Female", value: 120, color: "#db2777" },
];

const COLORS = ["#2563eb", "#db2777"];

export function TeacherDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 750); return () => clearTimeout(t); }, []);

  if (loading) return (
    <div className="space-y-5 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => <div key={i} className="h-24 bg-gray-200 rounded-xl" />)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 h-64 bg-gray-200 rounded-xl" />
        <div className="h-64 bg-gray-200 rounded-xl" />
      </div>
      <div className="h-32 bg-gray-200 rounded-xl" />
      <div className="h-48 bg-gray-200 rounded-xl" />
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-green-200 p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-xs mb-1">My Sections</p>
              <p className="text-2xl font-bold text-green-700">5</p>
              <p className="text-gray-400 text-xs mt-1">Grades 7, 8 & 9</p>
            </div>
            <div className="bg-green-100 w-11 h-11 rounded-xl flex items-center justify-center">
              <Layers size={20} className="text-green-700" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-emerald-200 p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-xs mb-1">Total Enrolled Students</p>
              <p className="text-2xl font-bold text-emerald-700">238</p>
              <p className="text-gray-400 text-xs mt-1">Across all my sections</p>
            </div>
            <div className="bg-emerald-100 w-11 h-11 rounded-xl flex items-center justify-center">
              <Users size={20} className="text-emerald-700" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-teal-200 p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-500 text-xs mb-1">Average Class Performance</p>
              <p className="text-2xl font-bold text-teal-700">85.4</p>
              <p className="text-gray-400 text-xs mt-1">Very Satisfactory</p>
            </div>
            <div className="bg-teal-100 w-11 h-11 rounded-xl flex items-center justify-center">
              <TrendingUp size={20} className="text-teal-700" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4">Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={gradeDistribution} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="range" tick={{ fontSize: 11, fill: "#6b7280" }} />
              <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} />
              <Tooltip
                contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "12px" }}
                formatter={(value) => [`${value} students`, "Count"]}
              />
              <Bar dataKey="count" fill="#16a34a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-2">Gender Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={genderData}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {genderData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
              <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-around mt-2">
            {genderData.map((d, i) => (
              <div key={d.name} className="text-center">
                <p className="font-bold text-gray-800">{d.value}</p>
                <p className="text-xs text-gray-500">{d.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => navigate("/teacher/enroll")}
            className="flex items-center gap-3 p-4 rounded-xl border-2 border-green-200 hover:border-green-400 hover:bg-green-50 transition group"
          >
            <div className="w-11 h-11 bg-green-100 group-hover:bg-green-200 rounded-xl flex items-center justify-center transition">
              <UserPlus size={20} className="text-green-700" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-800 text-sm">Enroll Student</p>
              <p className="text-gray-400 text-xs">New or returning student</p>
            </div>
          </button>
          <button
            onClick={() => navigate("/teacher/grades")}
            className="flex items-center gap-3 p-4 rounded-xl border-2 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50 transition group"
          >
            <div className="w-11 h-11 bg-emerald-100 group-hover:bg-emerald-200 rounded-xl flex items-center justify-center transition">
              <BookOpen size={20} className="text-emerald-700" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-800 text-sm">Encode Grades</p>
              <p className="text-gray-400 text-xs">Enter quarterly grades</p>
            </div>
          </button>
          <button
            onClick={() => navigate("/teacher/upload")}
            className="flex items-center gap-3 p-4 rounded-xl border-2 border-teal-200 hover:border-teal-400 hover:bg-teal-50 transition group"
          >
            <div className="w-11 h-11 bg-teal-100 group-hover:bg-teal-200 rounded-xl flex items-center justify-center transition">
              <Upload size={20} className="text-teal-700" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-800 text-sm">Upload Past Grades</p>
              <p className="text-gray-400 text-xs">Import from Excel template</p>
            </div>
          </button>
        </div>
      </div>

      {/* My Sections Summary */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">My Sections Overview</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-6 py-3 text-gray-500 text-xs font-medium uppercase tracking-wider">Section</th>
                <th className="text-left px-6 py-3 text-gray-500 text-xs font-medium uppercase tracking-wider">Grade</th>
                <th className="text-left px-6 py-3 text-gray-500 text-xs font-medium uppercase tracking-wider">Students</th>
                <th className="text-left px-6 py-3 text-gray-500 text-xs font-medium uppercase tracking-wider">Capacity</th>
                <th className="text-left px-6 py-3 text-gray-500 text-xs font-medium uppercase tracking-wider">Occupancy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { name: "7-Star", grade: 7, students: 42, capacity: 45 },
                { name: "7-Gold", grade: 7, students: 40, capacity: 45 },
                { name: "8-Silver", grade: 8, students: 37, capacity: 45 },
                { name: "9-Star", grade: 9, students: 48, capacity: 50 },
                { name: "9-Gold", grade: 9, students: 46, capacity: 50 },
              ].map((s) => {
                const pct = Math.round((s.students / s.capacity) * 100);
                return (
                  <tr key={s.name} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-3.5 font-semibold text-gray-800">{s.name}</td>
                    <td className="px-6 py-3.5 text-gray-600">Grade {s.grade}</td>
                    <td className="px-6 py-3.5 text-gray-700 font-medium">{s.students}</td>
                    <td className="px-6 py-3.5 text-gray-500">{s.capacity}</td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5 max-w-[80px]">
                          <div
                            className={`h-1.5 rounded-full ${pct >= 90 ? "bg-orange-500" : "bg-green-500"}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
