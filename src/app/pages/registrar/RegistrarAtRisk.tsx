import React, { useState } from "react";
import { Brain, AlertTriangle, CheckCircle, Clock, TrendingDown, TrendingUp, Info } from "lucide-react";

const AT_RISK_DATA = [
  { id: "2026-07-0002", name: "Juan dela Cruz", section: "7-Gold", q1: 82, q2: 79, q3: 75, riskScore: 68, risk: "At-Risk", trend: "down", teacher: "Mr. Ramon Dela Cruz" },
  { id: "2026-08-0002", name: "Carlo Mendoza", section: "8-Regular", q1: 80, q2: 76, q3: 73, riskScore: 55, risk: "At-Risk", trend: "down", teacher: "Ms. Linda Fernandez" },
  { id: "2026-08-0001", name: "Ana Reyes", section: "8-Silver", q1: 85, q2: 83, q3: 80, riskScore: 72, risk: "Needs Monitoring", trend: "down", teacher: "Ms. Linda Fernandez" },
  { id: "2026-09-0002", name: "Miguel Torres", section: "9-Gold", q1: 90, q2: 87, q3: 85, riskScore: 81, risk: "Needs Monitoring", trend: "down", teacher: "Mr. Eduardo Ocampo" },
  { id: "2026-07-0001", name: "Maria Santos", section: "7-Star", q1: 92, q2: 93, q3: 94, riskScore: 96, risk: "On Track", trend: "up", teacher: "Mr. Ramon Dela Cruz" },
  { id: "2026-09-0001", name: "Sofia Villanueva", section: "9-Star", q1: 95, q2: 96, q3: 95, riskScore: 98, risk: "On Track", trend: "stable", teacher: "Ms. Patricia Lim" },
  { id: "2026-10-0001", name: "Isabella Garcia", section: "10-Silver", q1: 84, q2: 85, q3: 84, riskScore: 85, risk: "On Track", trend: "stable", teacher: "Mr. Fernando Castro" },
  { id: "2026-11-0001", name: "Rafael Aquino", section: "11-Star", q1: 91, q2: 92, q3: 93, riskScore: 97, risk: "On Track", trend: "up", teacher: "Mr. Eduardo Ocampo" },
];

const RISK_CONFIG: Record<string, { color: string; dot: string }> = {
  "At-Risk": { color: "bg-red-100 text-red-700 border-red-200", dot: "bg-red-500" },
  "Needs Monitoring": { color: "bg-amber-100 text-amber-700 border-amber-200", dot: "bg-amber-500" },
  "On Track": { color: "bg-green-100 text-green-700 border-green-200", dot: "bg-green-500" },
};

type RiskFilter = "All" | "At-Risk" | "Needs Monitoring" | "On Track";

export function RegistrarAtRisk() {
  const [filter, setFilter] = useState<RiskFilter>("All");
  const filtered = filter === "All" ? AT_RISK_DATA : AT_RISK_DATA.filter(s => s.risk === filter);
  const atRiskCount = AT_RISK_DATA.filter(s => s.risk === "At-Risk").length;
  const monitorCount = AT_RISK_DATA.filter(s => s.risk === "Needs Monitoring").length;
  const onTrackCount = AT_RISK_DATA.filter(s => s.risk === "On Track").length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center"><Brain size={20} className="text-violet-700" /></div>
          <div>
            <h2 className="font-bold text-gray-800">At-Risk Students — System-Wide View</h2>
            <p className="text-gray-500 text-sm">AI-generated risk classifications across all grade levels and sections</p>
          </div>
        </div>
      </div>

      <div className="bg-violet-50 border border-violet-200 rounded-xl p-4 flex gap-3">
        <Info size={17} className="text-violet-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-violet-700 leading-relaxed">
          This panel shows the <strong>AI-generated at-risk classifications</strong> for all students across all sections, as computed by the Linear Regression predictive model.
          Classifications are updated each time a teacher runs the prediction model from their portal. Red badges indicate students requiring immediate attention.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-red-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-1"><p className="text-xs text-gray-500">At-Risk</p><AlertTriangle size={14} className="text-red-500" /></div>
          <p className="text-2xl font-bold text-red-600">{atRiskCount}</p>
          <p className="text-xs text-red-400 mt-1">Requires immediate action</p>
        </div>
        <div className="bg-white rounded-xl border border-amber-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-1"><p className="text-xs text-gray-500">Needs Monitoring</p><Clock size={14} className="text-amber-500" /></div>
          <p className="text-2xl font-bold text-amber-600">{monitorCount}</p>
          <p className="text-xs text-amber-400 mt-1">Declining trend</p>
        </div>
        <div className="bg-white rounded-xl border border-green-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-1"><p className="text-xs text-gray-500">On Track</p><CheckCircle size={14} className="text-green-500" /></div>
          <p className="text-2xl font-bold text-green-600">{onTrackCount}</p>
          <p className="text-xs text-green-400 mt-1">Performing well</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100 px-5 pt-4 gap-2">
          {(["All", "At-Risk", "Needs Monitoring", "On Track"] as RiskFilter[]).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition mb-3 ${filter === f ? "bg-violet-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Student</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Section</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Teacher</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Q1</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Q2</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Q3</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Trend</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Risk Score</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Classification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(s => {
                const cfg = RISK_CONFIG[s.risk];
                return (
                  <tr key={s.id} className="hover:bg-gray-50/60">
                    <td className="px-5 py-3"><div className="flex items-center gap-2"><span className={`w-2 h-2 rounded-full ${cfg.dot}`} /><span className="font-medium text-gray-700">{s.name}</span></div></td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{s.section}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{s.teacher}</td>
                    <td className="px-4 py-3 text-center text-xs font-mono">{s.q1}</td>
                    <td className="px-4 py-3 text-center text-xs font-mono">{s.q2}</td>
                    <td className="px-4 py-3 text-center text-xs font-mono">{s.q3}</td>
                    <td className="px-4 py-3 text-center">
                      {s.trend === "down" ? <TrendingDown size={14} className="text-red-500 mx-auto" /> : s.trend === "up" ? <TrendingUp size={14} className="text-green-500 mx-auto" /> : <span className="text-gray-400 text-xs">—</span>}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <div className="w-16 bg-gray-100 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${s.riskScore >= 85 ? "bg-green-500" : s.riskScore >= 70 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${s.riskScore}%` }} />
                        </div>
                        <span className="text-xs font-bold text-gray-700">{s.riskScore}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${cfg.color}`}>{s.risk}</span></td>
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
