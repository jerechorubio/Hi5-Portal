import React, { useState, useRef } from "react";
import { CheckCircle, Pencil, X, Camera, Lock, Mail, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function RegistrarProfile() {
  const { showToast, profilePhoto, setProfilePhoto } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: "Ms. Carla Reyes", email: "creyes@school.edu.ph",
    phone: "09281234567", address: "Sta. Cruz, Tinambac, Camarines Sur",
    employeeId: "EMP-2015-003", designation: "Administrative Officer II",
    dateHired: "2015-08-01", division: "Schools Division of Camarines Sur",
    district: "Tinambac District",
  });
  const [draft, setDraft] = useState({ name: form.name, phone: form.phone, address: form.address });
  const fileRef = useRef<HTMLInputElement>(null);

  const [emailSection, setEmailSection] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [emailConfirm, setEmailConfirm] = useState("");
  const [emailError, setEmailError] = useState("");

  const [pwSection, setPwSection] = useState(false);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pwError, setPwError] = useState("");

  const handleSave = () => { setForm(prev => ({ ...prev, ...draft })); setEditing(false); showToast("success", "Profile updated successfully."); };
  const handleCancel = () => { setDraft({ name: form.name, phone: form.phone, address: form.address }); setEditing(false); };
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { showToast("error", "Photo must be under 2MB."); return; }
    const reader = new FileReader();
    reader.onload = () => { setProfilePhoto(reader.result as string); showToast("success", "Profile photo updated!"); };
    reader.readAsDataURL(file);
  };

  const handleEmailChange = () => {
    setEmailError("");
    if (!newEmail.includes("@")) { setEmailError("Enter a valid email address."); return; }
    if (newEmail !== emailConfirm) { setEmailError("Email addresses do not match."); return; }
    setForm(prev => ({ ...prev, email: newEmail }));
    setNewEmail(""); setEmailConfirm("");
    setEmailSection(false);
    showToast("success", "Email address updated successfully.");
  };

  const handlePasswordChange = () => {
    setPwError("");
    if (!currentPw) { setPwError("Enter your current password."); return; }
    if (newPw.length < 8) { setPwError("New password must be at least 8 characters."); return; }
    if (newPw !== confirmPw) { setPwError("New passwords do not match."); return; }
    setCurrentPw(""); setNewPw(""); setConfirmPw("");
    setPwSection(false);
    showToast("success", "Password changed successfully.");
  };

  const editableFields = [
    { label: "Full Name", key: "name" },
    { label: "Phone Number", key: "phone" },
    { label: "Address", key: "address", full: true },
  ];
  const readOnlyFields = [
    { label: "Designation", value: form.designation }, { label: "Employee ID", value: form.employeeId },
    { label: "Date Hired", value: form.dateHired }, { label: "Division", value: form.division },
    { label: "District", value: form.district },
  ];
  const responsibilities = [
    "SF1 — School Register Generation", "SF5 — Promotion Report Generation",
    "SF9 — Progress Report Card Generation", "SF10 — Permanent Record Management",
    "Student Record Verification", "Enrollment Report Management",
    "Promotion Records Monitoring", "At-Risk Student Monitoring",
    "Section Population Reports", "Enrollment Status Tracking",
  ];

  return (
    <div className="space-y-4 max-w-3xl">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-4">
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center overflow-hidden border-2 border-purple-200 text-xl font-bold text-purple-700">
            {profilePhoto ? <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" /> : form.name.charAt(0)}
          </div>
          <button onClick={() => fileRef.current?.click()} className="absolute bottom-0 right-0 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition shadow">
            <Camera size={11} className="text-white" />
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-bold text-gray-800">{form.name}</h2>
            <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-0.5 rounded-full">Registrar</span>
          </div>
          <p className="text-gray-500 text-sm">{form.designation}</p>
          <p className="text-gray-400 text-xs mt-0.5">{form.email} · ID: {form.employeeId}</p>
          <p className="text-xs text-emerald-500 mt-1 cursor-pointer hover:underline" onClick={() => fileRef.current?.click()}>Click photo to change</p>
        </div>
      </div>

      {/* Editable Info */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800 text-sm">Personal Information</h3>
          {!editing
            ? <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 text-xs text-purple-600 hover:text-purple-700 font-medium"><Pencil size={12} />Edit</button>
            : <div className="flex gap-2">
                <button onClick={handleSave} className="text-xs bg-purple-600 text-white px-3 py-1.5 rounded-lg hover:bg-purple-700 font-medium">Save</button>
                <button onClick={handleCancel} className="text-xs text-gray-500 px-2 py-1.5 font-medium flex items-center gap-1"><X size={11} />Cancel</button>
              </div>
          }
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {editableFields.map(f => (
            <div key={f.key} className={(f as any).full ? "sm:col-span-2" : ""}>
              <p className="text-xs text-gray-400 mb-1">{f.label}</p>
              {editing
                ? <input value={(draft as any)[f.key]} onChange={e => setDraft(d => ({ ...d, [f.key]: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
                : <p className="text-sm font-medium text-gray-800">{(form as any)[f.key]}</p>
              }
            </div>
          ))}
        </div>
      </div>

      {/* Change Email */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Mail size={15} className="text-purple-500" />
            <h3 className="font-semibold text-gray-800 text-sm">Email Address</h3>
          </div>
          <button onClick={() => { setEmailSection(!emailSection); setEmailError(""); }}
            className="flex items-center gap-1.5 text-xs text-purple-600 hover:text-purple-700 font-medium">
            {emailSection ? <><X size={11} />Cancel</> : <><Pencil size={12} />Change Email</>}
          </button>
        </div>
        <p className="text-sm text-gray-700 mb-3">Current: <span className="font-medium">{form.email}</span></p>
        {emailSection && (
          <div className="space-y-3 border-t border-gray-100 pt-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">New Email Address</label>
              <input type="email" value={newEmail} onChange={e => { setNewEmail(e.target.value); setEmailError(""); }}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="new.email@school.edu.ph" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Confirm New Email</label>
              <input type="email" value={emailConfirm} onChange={e => { setEmailConfirm(e.target.value); setEmailError(""); }}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Repeat new email" />
            </div>
            {emailError && <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2"><AlertCircle size={13} />{emailError}</div>}
            <button onClick={handleEmailChange} className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium px-4 py-2 rounded-lg transition">Update Email</button>
          </div>
        )}
      </div>

      {/* Change Password */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Lock size={15} className="text-purple-500" />
            <h3 className="font-semibold text-gray-800 text-sm">Change Password</h3>
          </div>
          <button onClick={() => { setPwSection(!pwSection); setPwError(""); }}
            className="flex items-center gap-1.5 text-xs text-purple-600 hover:text-purple-700 font-medium">
            {pwSection ? <><X size={11} />Cancel</> : <><Pencil size={12} />Change Password</>}
          </button>
        </div>
        {!pwSection && <p className="text-xs text-gray-400">Use a strong password with at least 8 characters.</p>}
        {pwSection && (
          <div className="space-y-3">
            {[
              { label: "Current Password", val: currentPw, set: setCurrentPw, show: showCurrent, toggle: () => setShowCurrent(p => !p) },
              { label: "New Password", val: newPw, set: setNewPw, show: showNew, toggle: () => setShowNew(p => !p) },
              { label: "Confirm New Password", val: confirmPw, set: setConfirmPw, show: showConfirm, toggle: () => setShowConfirm(p => !p) },
            ].map(({ label, val, set, show, toggle }) => (
              <div key={label}>
                <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
                <div className="relative">
                  <input type={show ? "text" : "password"} value={val} onChange={e => { set(e.target.value); setPwError(""); }}
                    className="w-full border border-gray-200 rounded-lg px-3 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                    placeholder="••••••••" />
                  <button type="button" onClick={toggle} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {show ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            ))}
            {pwError && <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2"><AlertCircle size={13} />{pwError}</div>}
            <button onClick={handlePasswordChange} className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium px-4 py-2 rounded-lg transition">Update Password</button>
          </div>
        )}
      </div>

      {/* Read-only */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <h3 className="font-semibold text-gray-800 text-sm mb-4">Employment Information <span className="text-xs text-gray-400 font-normal">(Read-only)</span></h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {readOnlyFields.map(f => (
            <div key={f.label}>
              <p className="text-xs text-gray-400 mb-1">{f.label}</p>
              <p className="text-sm font-medium text-gray-800 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">{f.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <h3 className="font-semibold text-gray-800 text-sm mb-3">Registrar Responsibilities</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {responsibilities.map(r => (
            <div key={r} className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle size={13} className="text-purple-400 flex-shrink-0" />{r}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
