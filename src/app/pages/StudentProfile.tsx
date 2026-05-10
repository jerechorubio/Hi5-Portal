import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { ArrowLeft, User, BookOpen, BarChart2, FileSpreadsheet, Layers, Phone, MapPin, Download } from "lucide-react";
import { SAMPLE_STUDENTS, SAMPLE_GRADES } from "../data/sampleData";

const TABS = [
  { id: "personal", label: "Personal Information", icon: User },
  { id: "enrollment", label: "Enrollment History", icon: BookOpen },
  { id: "grades", label: "Grade History", icon: BarChart2 },
  { id: "files", label: "Uploaded Files", icon: FileSpreadsheet },
  { id: "sections", label: "Section History", icon: Layers },
];

const ENROLLMENT_HISTORY = [
  { sy: "2025–2026", grade: 7, section: "Pending → Star", status: "Enrolled", enrolled: "June 3, 2025", teacher: "Mr. Ramon Dela Cruz" },
];

const SECTION_HISTORY = [
  { sy: "2025–2026", grade: 7, section: "Pending Section", date: "June 3, 2025", reason: "Initial enrollment (no prior grades)" },
  { sy: "2025–2026", grade: 7, section: "Star Section", date: "June 15, 2025", reason: "Auto-assigned after grade computation (avg: 92.5)" },
];

const GRADE_HISTORY = [
  {
    sy: "2025–2026",
    grade: 7,
    section: "Star",
    subjects: [
      { name: "Mathematics", q1: 92, q2: 89, q3: 94, q4: 91, avg: 91.5 },
      { name: "English", q1: 88, q2: 90, q3: 87, q4: 92, avg: 89.25 },
      { name: "Science", q1: 95, q2: 93, q3: 96, q4: 94, avg: 94.5 },
      { name: "Filipino", q1: 85, q2: 87, q3: 83, q4: 86, avg: 85.25 },
      { name: "Araling Panlipunan", q1: 90, q2: 88, q3: 91, q4: 89, avg: 89.5 },
    ],
    generalAvg: 92.5,
    remarks: "PROMOTED",
  },
];

const UPLOADED_FILES = [
  { name: "Grade7_FirstQuarter_GradeSheet.xlsx", uploadedBy: "teacher01", date: "Sept 15, 2025", size: "24 KB", type: "Excel", records: 42 },
  { name: "Grade7_SecondQuarter_GradeSheet.xlsx", uploadedBy: "teacher01", date: "Nov 28, 2025", size: "24 KB", type: "Excel", records: 42 },
  { name: "SF9_MariaCantosSantos_2025.pdf", uploadedBy: "registrar01", date: "Dec 5, 2025", size: "180 KB", type: "PDF", records: null },
];

export function StudentProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("personal");

  const student = SAMPLE_STUDENTS.find(s => s.id === id) || SAMPLE_STUDENTS[0];

  const getDescriptor = (avg: number): string => {
    if (avg >= 90) return "Outstanding";
    if (avg >= 85) return "Very Satisfactory";
    if (avg >= 80) return "Satisfactory";
    if (avg >= 75) return "Fairly Satisfactory";
    return "Did Not Meet Expectations";
  };

  return (
    <div className="space-y-5">
      {/* Back + Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition flex-shrink-0"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="font-bold text-gray-800">Student Profile</h2>
          <p className="text-gray-500 text-sm">ID: {student.id}</p>
        </div>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-green-700 to-emerald-600 px-6 py-5">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-white text-2xl font-black">{student.name.charAt(0)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-bold text-xl">{student.name}</h3>
              <p className="text-green-200 text-sm mt-0.5">
                LRN: <span className="font-mono font-bold">{student.lrn}</span>
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full font-medium">Grade {student.grade}</span>
                <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full font-medium">{student.section} Section</span>
                <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full font-medium">{student.sex}</span>
                {student.classification.map(c => (
                  <span key={c} className="bg-yellow-400/30 text-yellow-100 text-xs px-2.5 py-1 rounded-full font-medium">{c}</span>
                ))}
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <div className="bg-white/20 rounded-xl px-4 py-3">
                <p className="text-green-100 text-xs">Overall Average</p>
                <p className="text-white text-3xl font-black">{student.average ?? "—"}</p>
                <p className="text-green-200 text-xs mt-0.5">{student.average ? getDescriptor(student.average) : "Pending"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-100 overflow-x-auto">
          <div className="flex">
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                    activeTab === tab.id
                      ? "border-green-600 text-green-700"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Personal Info */}
          {activeTab === "personal" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Basic Information</h4>
                {[
                  ["Full Name", student.name],
                  ["Student ID", student.id],
                  ["LRN", student.lrn],
                  ["Date of Birth", student.birthdate],
                  ["Sex", student.sex],
                  ["Classification", student.classification.join(", ") || "None"],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <span className="text-gray-400 text-sm w-36 flex-shrink-0">{k}</span>
                    <span className="font-medium text-gray-800 text-sm">{v}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">Contact Details</h4>
                {[
                  ["Address", student.address],
                  ["Guardian", student.guardian],
                  ["Contact No.", student.contact],
                  ["Status", student.status],
                  ["Grade Level", `Grade ${student.grade}`],
                  ["Section", `${student.section} Section`],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <span className="text-gray-400 text-sm w-36 flex-shrink-0">{k}</span>
                    <span className="font-medium text-gray-800 text-sm">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Enrollment History */}
          {activeTab === "enrollment" && (
            <div>
              <h4 className="font-semibold text-gray-700 mb-4">Enrollment Records</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-gray-100 rounded-xl overflow-hidden">
                  <thead>
                    <tr className="bg-gray-50">
                      {["School Year", "Grade Level", "Section", "Enrolled By", "Enrollment Date", "Status"].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-gray-500 text-xs font-medium uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ENROLLMENT_HISTORY.map((e, i) => (
                      <tr key={i} className="border-t border-gray-50 hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-800">{e.sy}</td>
                        <td className="px-4 py-3 text-gray-600">Grade {e.grade}</td>
                        <td className="px-4 py-3 text-gray-600">{e.section}</td>
                        <td className="px-4 py-3 text-gray-600">{e.teacher}</td>
                        <td className="px-4 py-3 text-gray-600">{e.enrolled}</td>
                        <td className="px-4 py-3">
                          <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">{e.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Grade History */}
          {activeTab === "grades" && (
            <div className="space-y-5">
              {GRADE_HISTORY.map((yr, i) => (
                <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="bg-green-50 px-4 py-3 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-gray-800">SY {yr.sy} · Grade {yr.grade} – {yr.section} Section</p>
                      <p className="text-gray-500 text-xs mt-0.5">General Average: <span className="font-bold text-green-700">{yr.generalAvg}</span> · {yr.remarks}</p>
                    </div>
                    <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">{yr.remarks}</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                          {["Subject", "Q1", "Q2", "Q3", "Q4", "Average", "Descriptor"].map(h => (
                            <th key={h} className="text-left px-4 py-2.5 text-gray-500 text-xs font-medium uppercase tracking-wider">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {yr.subjects.map(subj => (
                          <tr key={subj.name} className="hover:bg-gray-50">
                            <td className="px-4 py-2.5 font-medium text-gray-800">{subj.name}</td>
                            {[subj.q1, subj.q2, subj.q3, subj.q4].map((v, j) => (
                              <td key={j} className="px-4 py-2.5 text-gray-600">{v}</td>
                            ))}
                            <td className="px-4 py-2.5 font-bold text-green-700">{subj.avg}</td>
                            <td className="px-4 py-2.5 text-xs text-green-600">{getDescriptor(subj.avg)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Uploaded Files */}
          {activeTab === "files" && (
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-700 mb-3">Uploaded Documents & Files</h4>
              {UPLOADED_FILES.map((file, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${file.type === "PDF" ? "bg-red-100" : "bg-green-100"}`}>
                    <span className={`text-xs font-bold ${file.type === "PDF" ? "text-red-600" : "text-green-600"}`}>{file.type}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 text-sm truncate">{file.name}</p>
                    <p className="text-gray-400 text-xs mt-0.5">Uploaded by {file.uploadedBy} · {file.date} · {file.size}{file.records ? ` · ${file.records} records` : ""}</p>
                  </div>
                  <button className="flex items-center gap-1 text-green-600 hover:text-green-800 text-xs font-medium flex-shrink-0">
                    <Download size={12} /> Download
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Section History */}
          {activeTab === "sections" && (
            <div>
              <h4 className="font-semibold text-gray-700 mb-4">Section Assignment History</h4>
              <div className="space-y-3">
                {SECTION_HISTORY.map((h, i) => (
                  <div key={i} className={`flex gap-4 p-4 rounded-xl border ${h.section.includes("Pending") ? "bg-orange-50 border-orange-200" : "bg-green-50 border-green-200"}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${h.section.includes("Pending") ? "bg-orange-200" : "bg-green-200"}`}>
                      <span className="text-lg">{h.section.includes("Pending") ? "⏳" : "⭐"}</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{h.section}</p>
                      <p className="text-gray-500 text-sm">SY {h.sy} · Grade {h.grade}</p>
                      <p className="text-gray-500 text-xs mt-1">Effective: {h.date}</p>
                      <p className="text-gray-400 text-xs mt-0.5">Reason: {h.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
