import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Users, BookOpen, Layers, Calendar, TrendingUp, Award,
  UserCheck, AlertTriangle, BarChart2, PieChart as PieIcon,
  ArrowUpRight, Clock, Brain, CheckCircle
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line, AreaChart, Area
} from "recharts";
import { ENROLLMENT_STATS, ACTIVITY_LOGS, USERS } from "../../data/sampleData";

const enrollmentByGender = ENROLLMENT_STATS.map(s => ({
  grade: s.grade.replace("Grade ", "Gr."),
  Male: s.male,
  Female: s.female,
  Total: s.enrolled,
}));

const classifData = [
  { name: "4Ps Beneficiary", value: 142, color: "#2563eb" },
  { name: "PWD", value: 38, color: "#7c3aed" },
  { name: "Transferee", value: 24, color: "#0891b2" },
  { name: "Non-Reader", value: 11, color: "#dc2626" },
  { name: "Regular", value: 328, color: "#64748b" },
];

const sectionDistData = [
  { name: "Star", value: 6, color: "#f59e0b" },
  { name: "Gold", value: 4, color: "#d97706" },
  { name: "Silver", value: 2, color: "#94a3b8" },
  { name: "Regular", value: 2, color: "#3b82f6" },
  { name: "Non-Reader", value: 1, color: "#ef4444" },
];

const enrollmentTrend = [
  { month: "Aug", enrolled: 480 },
  { month: "Sep", enrolled: 512 },
  { month: "Oct", enrolled: 527 },
  { month: "Nov", enrolled: 535 },
  { month: "Dec", enrolled: 539 },
  { month: "Jan", enrolled: 541 },
  { month: "Feb", enrolled: 543 },
];

// AI At-Risk summary data (system-wide)
const atRiskSummary = [
  { grade: "Grade 7", atRisk: 3, monitoring: 5, onTrack: 147 },
  { grade: "Grade 8", atRisk: 4, monitoring: 6, onTrack: 144 },
  { grade: "Grade 9", atRisk: 2, monitoring: 4, onTrack: 88 },
  { grade: "Grade 10", atRisk: 1, monitoring: 2, onTrack: 41 },
  { grade: "Grade 11", atRisk: 1, monitoring: 1, onTrack: 47 },
  { grade: "Grade 12", atRisk: 0, monitoring: 2, onTrack: 45 },
];

const totalEnrolled = ENROLLMENT_STATS.reduce((a, s) => a + s.enrolled, 0);
const totalCapacity = ENROLLMENT_STATS.reduce((a, s) => a + s.capacity, 0);
const activeUsers = USERS.filter(u => u.status === "Active").length;
const totalAtRisk = atRiskSummary.reduce((a, r) => a + r.atRisk, 0);
const totalMonitoring = atRiskSummary.reduce((a, r) => a + r.monitoring, 0);

const roleColor: Record<string, string> = {
  Admin: "bg-blue-100 text-blue-800",
  Teacher: "bg-emerald-100 text-emerald-700",
  Registrar: "bg-purple-100 text-purple-800",
};

export function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="space-y-5 animate-pulse">
        <div className="h-28 bg-gray-200 rounded-2xl" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-gray-200 rounded-xl" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 h-64 bg-gray-200 rounded-xl" />
          <div className="h-64 bg-gray-200 rounded-xl" />
        </div>
      </div>
    );
  }

  const statCards = [
    {
      label: "Total Enrolled",
      value: totalEnrolled.toString(),
      sub: `of ${totalCapacity} capacity`,
      icon: Users,
      color: "bg-blue-600",
      light: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-700",
      change: "+38 this week",
      trend: "up",
    },
    {
      label: "Active Teachers",
      value: "24",
      sub: "Across all grade levels",
      icon: BookOpen,
      color: "bg-emerald-600",
      light: "bg-emerald-50",
      border: "border-emerald-200",
      text: "text-emerald-700",
      change: "All active",
      trend: "neutral",
    },
    {
      label: "Total Sections",
      value: "13",
      sub: "Across 6 grade levels",
      icon: Layers,
      color: "bg-indigo-600",
      light: "bg-indigo-50",
      border: "border-indigo-200",
      text: "text-indigo-700",
      change: "Auto-assigned",
      trend: "neutral",
    },
    {
      label: "Active System Users",
      value: activeUsers.toString(),
      sub: `of ${USERS.length} registered`,
      icon: UserCheck,
      color: "bg-violet-600",
      light: "bg-violet-50",
      border: "border-violet-200",
      text: "text-violet-700",
      change: "1 inactive",
      trend: "neutral",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Intro */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-5 text-white shadow-lg">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="font-bold text-lg">Admin Analytics Dashboard</h2>
            <p className="text-blue-200 text-sm mt-0.5">
              School Year 2025–2026 · Hi5 Portal · As of March 4, 2026
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate("/admin/users")}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
            >
              <Users size={15} /> Manage Users
            </button>
            <button
              onClick={() => navigate("/admin/settings")}
              className="bg-white text-blue-800 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
            >
              <BarChart2 size={15} /> School Settings
            </button>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={`bg-white rounded-xl border ${card.border} p-4 shadow-sm hover:shadow-md transition`}>
              <div className="flex items-start justify-between mb-3">
                <div className={`${card.color} w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <Icon size={18} className="text-white" />
                </div>
                {card.trend === "up" && (
                  <span className="flex items-center gap-0.5 text-xs text-emerald-600 font-medium">
                    <ArrowUpRight size={12} /> {card.change}
                  </span>
                )}
              </div>
              <p className={`text-2xl font-bold ${card.text}`}>{card.value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{card.label}</p>
              <p className="text-gray-400 text-xs mt-1">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Enrollment by Grade */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-800">Enrollment by Grade Level</h3>
              <p className="text-gray-400 text-xs mt-0.5">Male vs. Female distribution</p>
            </div>
            <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full font-medium border border-blue-100">
              SY 2025–2026
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={enrollmentByGender} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="grade" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#6b7280" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: "10px", border: "1px solid #e2e8f0", fontSize: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
              />
              <Bar dataKey="Male" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Female" fill="#a78bfa" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2 justify-center">
            <span className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="w-3 h-3 rounded bg-blue-500 inline-block" /> Male
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="w-3 h-3 rounded bg-violet-400 inline-block" /> Female
            </span>
          </div>
        </div>

        {/* 4Ps & PWD Pie */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-800">4Ps & PWD Summary</h3>
            <p className="text-gray-400 text-xs mt-0.5">Learner classification breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={classifData}
                cx="50%"
                cy="50%"
                outerRadius={68}
                innerRadius={30}
                dataKey="value"
                paddingAngle={2}
              >
                {classifData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "11px", border: "1px solid #e2e8f0" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-3">
            {classifData.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full inline-block flex-shrink-0" style={{ backgroundColor: d.color }} />
                  <span className="text-gray-600">{d.name}</span>
                </span>
                <span className="font-bold text-gray-700">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Enrollment Trend */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-800">Enrollment Growth Trend</h3>
              <p className="text-gray-400 text-xs mt-0.5">Monthly cumulative enrollment</p>
            </div>
            <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
              <ArrowUpRight size={12} /> +13.1% from August
            </span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={enrollmentTrend}>
              <defs>
                <linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#6b7280" }} domain={[460, 560]} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
              <Area
                type="monotone"
                dataKey="enrolled"
                stroke="#3b82f6"
                strokeWidth={2.5}
                fill="url(#enrollGrad)"
                dot={{ fill: "#3b82f6", r: 3 }}
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Section Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-800">Section Distribution</h3>
            <p className="text-gray-400 text-xs mt-0.5">By section type (13 total)</p>
          </div>
          <div className="space-y-3">
            {sectionDistData.map(d => (
              <div key={d.name} className="flex items-center gap-3">
                <span className="text-xs text-gray-600 w-16 flex-shrink-0">{d.name}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(d.value / 13) * 100}%`, backgroundColor: d.color }}
                  />
                </div>
                <span className="text-xs font-bold text-gray-700 w-4 text-right">{d.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-500">4Ps Enrolled</p>
                <p className="font-bold text-amber-700 text-lg">142</p>
              </div>
              <div className="bg-purple-50 border border-purple-100 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-500">PWD Enrolled</p>
                <p className="font-bold text-purple-700 text-lg">38</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI At-Risk System-Wide Summary */}
      <div className="bg-white rounded-xl border border-violet-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-violet-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center">
              <Brain size={16} className="text-violet-700" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">AI At-Risk Detection — System-Wide Summary</h3>
              <p className="text-gray-400 text-xs mt-0.5">Linear Regression model · Last run: Feb 22, 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
              <AlertTriangle size={11} /> {totalAtRisk} At-Risk
            </span>
            <span className="flex items-center gap-1.5 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-semibold">
              <Clock size={11} /> {totalMonitoring} Monitoring
            </span>
            <span className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
              <CheckCircle size={11} /> {totalEnrolled - totalAtRisk - totalMonitoring} On Track
            </span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-violet-50 border-b border-violet-100">
                <th className="text-left px-5 py-3 text-violet-700 font-semibold text-xs uppercase tracking-wider">Grade Level</th>
                <th className="text-center px-4 py-3 text-red-600 font-semibold text-xs uppercase tracking-wider">At-Risk</th>
                <th className="text-center px-4 py-3 text-amber-600 font-semibold text-xs uppercase tracking-wider">Needs Monitoring</th>
                <th className="text-center px-4 py-3 text-green-600 font-semibold text-xs uppercase tracking-wider">On Track</th>
                <th className="text-center px-4 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Total</th>
                <th className="text-center px-4 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Risk Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {atRiskSummary.map(r => {
                const total = r.atRisk + r.monitoring + r.onTrack;
                const riskRate = Math.round(((r.atRisk + r.monitoring) / total) * 100);
                return (
                  <tr key={r.grade} className="hover:bg-violet-50/30 transition">
                    <td className="px-5 py-3 font-medium text-gray-800 text-sm">{r.grade}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`font-bold ${r.atRisk > 0 ? "text-red-600" : "text-gray-300"}`}>{r.atRisk}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`font-bold ${r.monitoring > 0 ? "text-amber-600" : "text-gray-300"}`}>{r.monitoring}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="font-bold text-green-600">{r.onTrack}</span>
                    </td>
                    <td className="px-4 py-3 text-center text-gray-600 font-medium">{total}</td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 bg-gray-100 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${riskRate >= 10 ? "bg-red-500" : riskRate >= 5 ? "bg-amber-500" : "bg-green-500"}`}
                            style={{ width: `${riskRate}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-gray-600">{riskRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Row: Grade Stats Table + Recent Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Enrollment per Grade Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">Grade-Level Enrollment Summary</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-blue-50 border-b border-blue-100">
                  <th className="text-left px-5 py-3 text-blue-700 font-semibold text-xs uppercase tracking-wider">Grade</th>
                  <th className="text-center px-4 py-3 text-blue-700 font-semibold text-xs uppercase tracking-wider">Enrolled</th>
                  <th className="text-center px-4 py-3 text-blue-700 font-semibold text-xs uppercase tracking-wider">Capacity</th>
                  <th className="text-center px-4 py-3 text-blue-700 font-semibold text-xs uppercase tracking-wider">Utilization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {ENROLLMENT_STATS.map((stat) => {
                  const pct = Math.round((stat.enrolled / stat.capacity) * 100);
                  const pctColor = pct >= 90 ? "text-red-600" : pct >= 75 ? "text-amber-600" : "text-emerald-600";
                  return (
                    <tr key={stat.grade} className="hover:bg-gray-50 transition">
                      <td className="px-5 py-3 font-medium text-gray-800 text-sm">{stat.grade}</td>
                      <td className="px-4 py-3 text-center font-bold text-blue-700">{stat.enrolled}</td>
                      <td className="px-4 py-3 text-center text-gray-500">{stat.capacity}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 bg-gray-100 rounded-full h-1.5">
                            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className={`text-xs font-semibold ${pctColor}`}>{pct}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">Recent System Activity</h3>
            <button
              onClick={() => navigate("/admin/logs")}
              className="text-blue-600 text-xs font-medium hover:underline"
            >
              View all →
            </button>
          </div>
          <div className="divide-y divide-gray-50">
            {ACTIVITY_LOGS.slice(0, 6).map((log) => (
              <div key={log.id} className="px-5 py-3 flex items-start gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  log.role === "Admin" ? "bg-blue-100" : log.role === "Teacher" ? "bg-emerald-100" : "bg-purple-100"
                }`}>
                  <span className={`text-xs font-bold ${
                    log.role === "Admin" ? "text-blue-700" : log.role === "Teacher" ? "text-emerald-700" : "text-purple-700"
                  }`}>{log.user.charAt(0).toUpperCase()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-700 leading-relaxed">{log.action}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${roleColor[log.role] || ""}`}>{log.role}</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock size={10} /> {log.timestamp.split(" ")[1]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
