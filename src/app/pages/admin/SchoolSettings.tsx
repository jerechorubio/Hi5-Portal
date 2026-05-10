import React, { useState } from "react";
import {
  Settings, Calendar, Layers, Save, CheckCircle,
  AlertTriangle, Info, Lock, Unlock, ChevronDown,
  GraduationCap, Star, Award, Shield, BookOpen, BookMarked
} from "lucide-react";

interface SectionThreshold {
  section: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  min: number;
  max: number | null;
  description: string;
  locked?: boolean;
}

const initialThresholds: SectionThreshold[] = [
  {
    section: "Star Section",
    icon: <Star size={16} className="text-amber-500" fill="currentColor" />,
    color: "amber",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    textColor: "text-amber-700",
    min: 90,
    max: 100,
    description: "Top performers — highest general average",
  },
  {
    section: "Gold Section",
    icon: <Award size={16} className="text-yellow-600" />,
    color: "yellow",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    min: 85,
    max: 89,
    description: "High achievers — above average performance",
  },
  {
    section: "Silver Section",
    icon: <Shield size={16} className="text-slate-500" />,
    color: "slate",
    bgColor: "bg-slate-50",
    borderColor: "border-slate-200",
    textColor: "text-slate-600",
    min: 80,
    max: 84,
    description: "Average performers — meeting grade standards",
  },
  {
    section: "Regular Section",
    icon: <BookOpen size={16} className="text-blue-500" />,
    color: "blue",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    textColor: "text-blue-600",
    min: 75,
    max: 79,
    description: "Below average — needs additional academic support",
  },
  {
    section: "Non-Reader Section",
    icon: <BookMarked size={16} className="text-red-500" />,
    color: "red",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    textColor: "text-red-600",
    min: 0,
    max: 74,
    description: "Intervention needed — remedial literacy program",
    locked: true,
  },
];

export function SchoolSettings() {
  const [thresholds, setThresholds] = useState(initialThresholds);
  const [schoolYear, setSchoolYear] = useState("2025-2026");
  const [enrollmentOpen, setEnrollmentOpen] = useState("2025-06-02");
  const [enrollmentClose, setEnrollmentClose] = useState("2025-07-31");
  const [enrollmentStatus, setEnrollmentStatus] = useState<"open" | "closed">("open");
  const [toast, setToast] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [schoolName, setSchoolName] = useState("Don Servillano Platon Memorial National High School");
  const [schoolId, setSchoolId] = useState("303480");
  const [region, setRegion] = useState("Region V (Bicol Region)");
  const [division, setDivision] = useState("Schools Division of Camarines Sur");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleSave = (section: string) => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      showToast(`${section} settings saved successfully.`);
    }, 900);
  };

  const updateThreshold = (idx: number, field: "min" | "max", value: number) => {
    setThresholds(prev => prev.map((t, i) => i === idx ? { ...t, [field]: value } : t));
  };

  return (
    <div className="space-y-5 max-w-4xl">
      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
          <CheckCircle size={16} className="text-emerald-600" />
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-5 text-white shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Settings size={20} className="text-white" />
          </div>
          <div>
            <h2 className="font-bold text-lg">School Settings</h2>
            <p className="text-blue-200 text-sm">Configure school year, enrollment period, and academic thresholds</p>
          </div>
        </div>
      </div>

      {/* School Information */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
          <GraduationCap size={18} className="text-blue-600" />
          <div>
            <h3 className="font-semibold text-gray-800">School Information</h3>
            <p className="text-gray-400 text-xs">Basic school profile and DepEd registration details</p>
          </div>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">School Name</label>
            <input
              type="text"
              value={schoolName}
              onChange={e => setSchoolName(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">School ID (DepEd)</label>
            <input
              type="text"
              value={schoolId}
              onChange={e => setSchoolId(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Region</label>
            <input
              type="text"
              value={region}
              onChange={e => setRegion(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Division</label>
            <input
              type="text"
              value={division}
              onChange={e => setDivision(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="px-5 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
          <button
            onClick={() => handleSave("School Information")}
            disabled={saving}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition shadow-sm"
          >
            <Save size={15} /> Save School Info
          </button>
        </div>
      </div>

      {/* School Year Configuration */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
          <Calendar size={18} className="text-blue-600" />
          <div>
            <h3 className="font-semibold text-gray-800">School Year Configuration</h3>
            <p className="text-gray-400 text-xs">Set the active school year and enrollment period</p>
          </div>
        </div>
        <div className="p-5 space-y-5">
          {/* School Year */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
              Active School Year
            </label>
            <div className="flex gap-3 items-center flex-wrap">
              <input
                type="text"
                value={schoolYear}
                onChange={e => setSchoolYear(e.target.value)}
                className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-40"
                placeholder="e.g. 2025-2026"
              />
              <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold border border-blue-200">
                Currently Active
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1.5">Format: YYYY-YYYY (e.g. 2025-2026). Changing this will affect all displayed records.</p>
          </div>

          {/* Enrollment Period */}
          <div className="border-t border-gray-100 pt-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-semibold text-gray-700">Enrollment Period</p>
                <p className="text-xs text-gray-400">Open and close dates for student enrollment</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setEnrollmentStatus("open")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    enrollmentStatus === "open"
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-gray-500 border-gray-200 hover:border-emerald-300"
                  }`}
                >
                  <Unlock size={12} /> Open
                </button>
                <button
                  onClick={() => setEnrollmentStatus("closed")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    enrollmentStatus === "closed"
                      ? "bg-red-600 text-white border-red-600"
                      : "bg-white text-gray-500 border-gray-200 hover:border-red-300"
                  }`}
                >
                  <Lock size={12} /> Closed
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                  Enrollment Opens
                </label>
                <input
                  type="date"
                  value={enrollmentOpen}
                  onChange={e => setEnrollmentOpen(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                  Enrollment Closes
                </label>
                <input
                  type="date"
                  value={enrollmentClose}
                  onChange={e => setEnrollmentClose(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className={`mt-3 flex items-start gap-2 p-3 rounded-xl border text-xs ${
              enrollmentStatus === "open"
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-red-50 border-red-200 text-red-700"
            }`}>
              {enrollmentStatus === "open" ? <Unlock size={13} className="mt-0.5 flex-shrink-0" /> : <Lock size={13} className="mt-0.5 flex-shrink-0" />}
              <span>
                Enrollment is currently <strong>{enrollmentStatus}</strong>.
                {enrollmentStatus === "open"
                  ? " Teachers can enroll new and returning students."
                  : " No new enrollments can be processed until re-opened."}
              </span>
            </div>
          </div>
        </div>
        <div className="px-5 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
          <button
            onClick={() => handleSave("School Year")}
            disabled={saving}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition shadow-sm"
          >
            <Save size={15} /> Save Year & Enrollment Settings
          </button>
        </div>
      </div>

      {/* Auto-Sectioning Grade Thresholds */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Layers size={18} className="text-blue-600" />
            <div>
              <h3 className="font-semibold text-gray-800">Auto-Sectioning Grade Thresholds</h3>
              <p className="text-gray-400 text-xs">Configure grade average ranges for automatic section assignment</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
            <AlertTriangle size={13} className="text-amber-500" />
            <span className="text-xs text-amber-700 font-medium">Changes affect next auto-sectioning run</span>
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-xl p-3 mb-4">
            <Info size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-blue-700">
              Grade averages from the previous school year are used to automatically assign sections to returning students.
              Thresholds must not overlap and must cover the full range from 0 to 100.
            </p>
          </div>

          {thresholds.map((t, idx) => (
            <div key={t.section} className={`rounded-xl border ${t.borderColor} ${t.bgColor} overflow-hidden`}>
              <button
                onClick={() => setExpandedSection(expandedSection === t.section ? null : t.section)}
                className="w-full px-4 py-3.5 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm border ${t.borderColor}`}>
                    {t.icon}
                  </div>
                  <div className="text-left">
                    <p className={`font-semibold text-sm ${t.textColor}`}>{t.section}</p>
                    <p className="text-gray-500 text-xs">{t.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-bold px-3 py-1 rounded-full bg-white border ${t.borderColor} ${t.textColor}`}>
                    {t.section === "Non-Reader Section"
                      ? `Below ${t.max! + 1}`
                      : t.max === 100
                      ? `${t.min} – 100`
                      : `${t.min} – ${t.max}`}
                  </span>
                  {t.locked && (
                    <span className="flex items-center gap-1 text-xs text-gray-500 bg-white px-2 py-1 rounded-lg border border-gray-200">
                      <Lock size={11} /> Fixed
                    </span>
                  )}
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform ${expandedSection === t.section ? "rotate-180" : ""}`}
                  />
                </div>
              </button>

              {expandedSection === t.section && (
                <div className="px-4 pb-4 border-t border-white/60 pt-4">
                  {t.locked ? (
                    <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/70 rounded-lg p-3 border border-gray-200">
                      <Lock size={13} className="text-gray-400" />
                      The Non-Reader threshold (below 75) is fixed per DepEd policy and cannot be customized.
                      All learners with a general average below 75 are automatically placed in the Non-Reader/Intervention section.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                          Minimum Average
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={t.min}
                          onChange={e => updateThreshold(idx, "min", Number(e.target.value))}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">
                          Maximum Average
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={t.max ?? ""}
                          onChange={e => updateThreshold(idx, "max", Number(e.target.value))}
                          disabled={t.max === 100}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white disabled:bg-gray-100 disabled:text-gray-400"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="px-5 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between gap-3">
          <p className="text-xs text-gray-400 flex items-center gap-1.5">
            <Info size={13} className="text-gray-400" />
            Thresholds apply to all Grade 7–12 sections upon next auto-sectioning run.
          </p>
          <button
            onClick={() => handleSave("Auto-Sectioning Thresholds")}
            disabled={saving}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition shadow-sm"
          >
            <Save size={15} /> Save Thresholds
          </button>
        </div>
      </div>
    </div>
  );
}
