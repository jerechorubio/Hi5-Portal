import React, { useState } from "react";
import { Brain, AlertTriangle, CheckCircle, Clock, TrendingDown, TrendingUp, Info, Zap } from "lucide-react";

const AT_RISK_DATA = [
  { id: "2026-07-0002", name: "Juan dela Cruz", section: "7-Gold", q1: 82, q2: 79, q3: 75, riskScore: 68, risk: "At-Risk", trend: "down", subjects: ["Mathematics", "Science"] },
  { id: "2026-08-0002", name: "Carlo Mendoza", section: "8-Regular", q1: 80, q2: 76, q3: 73, riskScore: 55, risk: "At-Risk", trend: "down", subjects: ["Filipino", "Araling Panlipunan"] },
  { id: "2026-08-0001", name: "Ana Reyes", section: "8-Silver", q1: 85, q2: 83, q3: 80, riskScore: 72, risk: "Needs Monitoring", trend: "down", subjects: ["Mathematics"] },
  { id: "2026-09-0002", name: "Miguel Torres", section: "9-Gold", q1: 90, q2: 87, q3: 85, riskScore: 81, risk: "Needs Monitoring", trend: "down", subjects: ["Science"] },
  { id: "2026-07-0001", name: "Maria Santos", section: "7-Star", q1: 92, q2: 93, q3: 94, riskScore: 96, risk: "On Track", trend: "up", subjects: [] },
  { id: "2026-09-0001", name: "Sofia Villanueva", section: "9-Star", q1: 95, q2: 96, q3: 95, riskScore: 98, risk: "On Track", trend: "stable", subjects: [] },
  { id: "2026-10-0001", name: "Isabella Garcia", section: "10-Silver", q1: 84, q2: 85, q3: 84, riskScore: 85, risk: "On Track", trend: "stable", subjects: [] },
  { id: "2026-11-0001", name: "Rafael Aquino", section: "11-Star", q1: 91, q2: 92, q3: 93, riskScore: 97, risk: "On Track", trend: "up", subjects: [] },
];

const RISK_CONFIG: Record<string, { color: string; dot: string; }> = {
  "At-Risk": { color: "bg-red-100 text-red-700 border-red-200", dot: "bg-red-500" },
  "Needs Monitoring": { color: "bg-amber-100 text-amber-700 border-amber-200", dot: "bg-amber-500" },
  "On Track": { color: "bg-green-100 text-green-700 border-green-200", dot: "bg-green-500" },
};

type RiskFilter = "All" | "At-Risk" | "Needs Monitoring" | "On Track";

export function AtRiskDetection() {
  const [filter, setFilter] = useState<RiskFilter>("All");
  const [selected, setSelected] = useState<typeof AT_RISK_DATA[0] | null>(null);
  const [ran, setRan] = useState(true);
  const [running, setRunning] = useState(false);

  const filtered = filter === "All" ? AT_RISK_DATA : AT_RISK_DATA.filter(s => s.risk === filter);
  const atRiskCount = AT_RISK_DATA.filter(s => s.risk === "At-Risk").length;
  const monitorCount = AT_RISK_DATA.filter(s => s.risk === "Needs Monitoring").length;
  const onTrackCount = AT_RISK_DATA.filter(s => s.risk === "On Track").length;

  const handleRunModel = () => {
    setRunning(true);
    setTimeout(() => { setRunning(false); setRan(true); }, 2200);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
              <Brain size={20} className="text-violet-700" />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">AI-Powered Student At-Risk Detection</h2>
              <p className="text-gray-500 text-sm">Linear Regression model analyzing Q1–Q3 grade trajectories</p>
            </div>
          </div>
          <button onClick={handleRunModel} disabled={running}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-300 text-white px-4 py-2 rounded-xl text-sm font-semibold transition">
            {running ? <><div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Running...</> : <><Zap size={14} /> Run Prediction</>}
          </button>
        </div>
      </div>

      <div className="bg-violet-50 border border-violet-200 rounded-xl p-4 flex gap-3">
        <Info size={17} className="text-violet-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold text-violet-800 mb-1">How the AI Model Works</p>
          <p className="text-violet-700 text-xs leading-relaxed">
            The system uses a <strong>Linear Regression model</strong> trained on historical quarterly grade data stored in the PostgreSQL database.
            It analyzes each student's Q1, Q2, and Q3 grade trajectory to project their Q4 outcome and compute a <strong>Risk Score (0–100)</strong>.
            Scores below 70 are flagged as <strong className="text-red-600">At-Risk</strong>, 70–84 as <strong className="text-amber-600">Needs Monitoring</strong>, and 85+ as <strong className="text-green-600">On Track</strong>.
            Results are also visible in the Registrar's dashboard.
          </p>
        </div>
      </div>

      {ran && (
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-red-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-1"><p className="text-xs text-gray-500">At-Risk</p><AlertTriangle size={14} className="text-red-500" /></div>
            <p className="text-2xl font-bold text-red-600">{atRiskCount}</p>
            <p className="text-xs text-red-400 mt-1">Immediate intervention needed</p>
          </div>
          <div className="bg-white rounded-xl border border-amber-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-1"><p className="text-xs text-gray-500">Needs Monitoring</p><Clock size={14} className="text-amber-500" /></div>
            <p className="text-2xl font-bold text-amber-600">{monitorCount}</p>
            <p className="text-xs text-amber-400 mt-1">Declining trend detected</p>
          </div>
          <div className="bg-white rounded-xl border border-green-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-1"><p className="text-xs text-gray-500">On Track</p><CheckCircle size={14} className="text-green-500" /></div>
            <p className="text-2xl font-bold text-green-600">{onTrackCount}</p>
            <p className="text-xs text-green-400 mt-1">Performing as expected</p>
          </div>
        </div>
      )}

      {ran && (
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
                  <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Q1</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Q2</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Q3</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Trend</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Risk Score</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Classification</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(s => {
                  const cfg = RISK_CONFIG[s.risk];
                  return (
                    <tr key={s.id} className="hover:bg-gray-50/60">
                      <td className="px-5 py-3"><div className="flex items-center gap-2"><span className={`w-2 h-2 rounded-full ${cfg.dot}`} /><span className="font-medium text-gray-700">{s.name}</span></div></td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{s.section}</td>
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
                      <td className="px-4 py-3 text-center"><button onClick={() => setSelected(s)} className="text-xs bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 px-2.5 py-1 rounded-lg transition">View</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className={`p-5 ${selected.risk === "At-Risk" ? "bg-red-600" : selected.risk === "Needs Monitoring" ? "bg-amber-500" : "bg-green-600"}`}>
              <div className="flex items-center justify-between">
                <div><p className="font-bold text-white text-lg">{selected.name}</p><p className="text-white/80 text-xs">{selected.section} · Risk Score: {selected.riskScore}/100</p></div>
                <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">{selected.risk}</span>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Grade Trajectory</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[["Q1", selected.q1], ["Q2", selected.q2], ["Q3", selected.q3]].map(([q, v]) => (
                    <div key={String(q)} className="bg-gray-50 rounded-lg p-2"><p className="text-xs text-gray-400">{q}</p><p className="text-xl font-bold text-gray-800">{v}</p></div>
                  ))}
                </div>
              </div>
              {selected.subjects.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Struggling Subjects</p>
                  <div className="flex gap-2 flex-wrap">{selected.subjects.map(s => <span key={s} className="bg-red-50 text-red-700 border border-red-200 text-xs px-2.5 py-1 rounded-lg">{s}</span>)}</div>
                </div>
              )}
              <div className="bg-violet-50 border border-violet-200 rounded-xl p-3">
                <p className="text-xs font-semibold text-violet-800 mb-1">AI Model Recommendation</p>
                <p className="text-xs text-violet-700">
                  {selected.risk === "At-Risk" ? "Significant declining trend detected. Immediate academic intervention and parent notification are strongly recommended."
                    : selected.risk === "Needs Monitoring" ? "Gradual decline detected. Targeted remedial support in flagged subjects is recommended."
                    : "Student is performing well. Continue regular monitoring to maintain current trajectory."}
                </p>
              </div>
              <button onClick={() => setSelected(null)} className="w-full bg-gray-800 hover:bg-gray-900 text-white py-2.5 rounded-xl text-sm font-semibold">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
