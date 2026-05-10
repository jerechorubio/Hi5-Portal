import React, { useState } from "react";
import {
  Users, Plus, Edit, Trash2, X, Search, Shield,
  GraduationCap, FileText, CheckCircle, AlertCircle,
  Key, Mail, User, Lock, Eye, EyeOff, Filter, Clock, Info
} from "lucide-react";
import { USERS } from "../../data/sampleData";

type UserRole = "Admin" | "Teacher" | "Registrar";

interface UserRecord {
  id: number;
  username: string;
  name: string;
  role: string;
  email: string;
  status: string;
  lastLogin: string;
}

const ROLES: UserRole[] = ["Admin", "Teacher", "Registrar"];

const PERMISSIONS: Record<UserRole, string[]> = {
  Admin: [
    "View & manage all user accounts",
    "Configure school settings & school year",
    "Set auto-sectioning thresholds",
    "View all activity logs",
    "Backup & restore database",
    "Manage enrollment periods",
  ],
  Teacher: [
    "Enroll new & returning students",
    "Encode and upload grades",
    "View & manage class sections",
    "Run auto-sectioning process",
    "View own student roster",
  ],
  Registrar: [
    "Search and view student records",
    "Generate SF1, SF5, SF9, and SF10",
    "View enrollment reports & analytics",
    "Monitor promotion records",
    "Monitor at-risk students",
  ],
};

const roleIcons: Record<string, React.ElementType> = {
  Admin: Shield,
  Teacher: GraduationCap,
  Registrar: FileText,
};

const roleBadge: Record<string, string> = {
  Admin: "bg-blue-100 text-blue-800 border-blue-200",
  Teacher: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Registrar: "bg-purple-100 text-purple-700 border-purple-200",
};

// Status tiers:
// Active   = logged in within 30 days
// Idle     = 30–60 days no login
// Inactive = 60+ days OR never logged in
function computeStatus(lastLogin: string): "Active" | "Idle" | "Inactive" {
  if (!lastLogin || lastLogin === "Never") return "Inactive";
  try {
    const last = new Date(lastLogin);
    const now = new Date("2026-02-22");
    const diffDays = (now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24);
    if (diffDays <= 30) return "Active";
    if (diffDays <= 60) return "Idle";
    return "Inactive";
  } catch {
    return "Active";
  }
}

const emptyUser = {
  name: "",
  username: "",
  email: "",
  role: "Teacher" as UserRole,
};

export function UserManagement() {
  const [users, setUsers] = useState<UserRecord[]>(
    USERS.map(u => ({ ...u, status: computeStatus(u.lastLogin) }))
  );
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState<UserRecord | null>(null);
  const [newUser, setNewUser] = useState(emptyUser);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<string>("All");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [toast, setToast] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);
  const [showPermissions, setShowPermissions] = useState<UserRole | null>(null);

  const showToast = (type: "success" | "error", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3500);
  };

  const openCreate = () => {
    setEditUser(null);
    setNewUser(emptyUser);
    setPassword("");
    setShowModal(true);
  };

  const openEdit = (user: UserRecord) => {
    setEditUser(user);
    setPassword("");
    setShowModal(true);
  };

  const handleSave = () => {
    if (editUser) {
      // On edit, recompute status from lastLogin
      const updated = { ...editUser, status: computeStatus(editUser.lastLogin) };
      setUsers(users.map(u => u.id === editUser.id ? updated : u));
      showToast("success", `User "${editUser.name}" updated successfully.`);
    } else {
      // New users are always Active with today's date as lastLogin
      const created: UserRecord = {
        ...newUser,
        id: users.length + 1,
        status: "Active",
        lastLogin: "2026-02-22 " + new Date().toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit" }),
      };
      setUsers([...users, created]);
      showToast("success", `User "${newUser.name}" created and assigned as ${newUser.role}. Status: Active.`);
    }
    setShowModal(false);
    setEditUser(null);
  };

  const handleDelete = (id: number) => {
    const user = users.find(u => u.id === id);
    setUsers(users.filter(u => u.id !== id));
    setShowDeleteConfirm(null);
    showToast("success", `User "${user?.name}" has been removed.`);
  };

  const filteredUsers = users.filter(u => {
    const matchSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchRole = filterRole === "All" || u.role === filterRole;
    const matchStatus = filterStatus === "All" || u.status === filterStatus;
    return matchSearch && matchRole && matchStatus;
  });

  const currentRole = (editUser?.role || newUser.role) as UserRole;

  const formValue = (field: keyof typeof emptyUser) =>
    editUser ? (editUser as any)[field] : (newUser as any)[field];

  const handleChange = (field: string, value: string) => {
    if (editUser) setEditUser({ ...editUser, [field]: value });
    else setNewUser({ ...newUser, [field]: value } as any);
  };

  const statusBadge = (status: string) => {
    if (status === "Active") return "bg-green-100 text-green-700 border-green-200";
    if (status === "Idle") return "bg-amber-100 text-amber-700 border-amber-200";
    return "bg-gray-100 text-gray-500 border-gray-200";
  };

  const statusDot = (status: string) => {
    if (status === "Active") return "bg-green-500 animate-pulse";
    if (status === "Idle") return "bg-amber-500";
    return "bg-gray-400";
  };

  return (
    <div className="space-y-5">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all ${
          toast.type === "success"
            ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
            : "bg-red-50 border border-red-200 text-red-800"
        }`}>
          {toast.type === "success" ? <CheckCircle size={16} className="text-emerald-600" /> : <AlertCircle size={16} className="text-red-500" />}
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Users size={16} className="text-white" />
              </div>
              <h2 className="font-bold text-gray-800">User Account Management</h2>
            </div>
            <p className="text-gray-500 text-sm">Create, edit, and manage system user accounts. Assign roles and control system access permissions.</p>
          </div>
          <button onClick={openCreate}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition shadow-sm">
            <Plus size={16} /> Add New User
          </button>
        </div>

        {/* Activity Status Policy Notice */}
        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3 flex gap-2">
          <Info size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-800 leading-relaxed">
            <strong>Activity Status Policy:</strong> Normal accounts show only their last login date — no badge is displayed.
            A <strong className="text-amber-700">🟡 Idle</strong> badge appears after <strong>30 days</strong> of no login.
            An <strong className="text-gray-600">⚫ Inactive</strong> badge appears after <strong>60 days</strong> of no login, or if the user has never logged in.
            Status is computed automatically and cannot be set manually.
          </p>
        </div>

        {/* Role tabs */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {ROLES.map(r => {
            const RoleIcon = roleIcons[r];
            return (
              <button key={r} onClick={() => setShowPermissions(showPermissions === r ? null : r)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition ${
                  showPermissions === r
                    ? "border-blue-400 bg-blue-50 text-blue-700"
                    : "border-gray-200 bg-gray-50 text-gray-600 hover:border-blue-200 hover:bg-blue-50"
                }`}>
                <RoleIcon size={14} />
                <span className="font-medium">{r}</span>
                <span className={`ml-auto text-xs px-1.5 py-0.5 rounded-full font-semibold ${roleBadge[r]}`}>
                  {users.filter(u => u.role === r).length}
                </span>
              </button>
            );
          })}
        </div>
        {showPermissions && (
          <div className="mt-3 p-4 bg-blue-50 border border-blue-100 rounded-xl">
            <p className="text-xs font-semibold text-blue-700 mb-2 uppercase tracking-wider">{showPermissions} Role Permissions</p>
            <ul className="space-y-1.5">
              {PERMISSIONS[showPermissions].map(perm => (
                <li key={perm} className="flex items-start gap-2 text-xs text-blue-800">
                  <CheckCircle size={12} className="text-blue-500 mt-0.5 flex-shrink-0" />{perm}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search by name, username, or email..."
            value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-400" />
          <select value={filterRole} onChange={e => setFilterRole(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option value="All">All Roles</option>
            {ROLES.map(r => <option key={r}>{r}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option value="All">All Status</option>
            <option>Idle</option>
            <option>Inactive</option>
          </select>
        </div>
        <span className="self-center text-xs text-gray-400">{filteredUsers.length} of {users.length} users</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-blue-50 border-b border-blue-100">
                {["User", "Username", "Role", "Flag", "Last Login", "Actions"].map(h => (
                  <th key={h} className={`${h === "Actions" ? "text-center" : "text-left"} px-5 py-3.5 text-blue-700 font-semibold text-xs uppercase tracking-wider`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredUsers.length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-gray-400 text-sm">No users found.</td></tr>
              ) : filteredUsers.map(user => {
                const RoleIcon = roleIcons[user.role] || User;
                return (
                  <tr key={user.id} className="hover:bg-blue-50/30 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-blue-700 font-bold text-sm">{user.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{user.name}</p>
                          <p className="text-gray-400 text-xs">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-500 font-mono text-xs">{user.username}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${roleBadge[user.role] || "bg-gray-100 text-gray-700 border-gray-200"}`}>
                        <RoleIcon size={11} />{user.role}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {user.status === "Idle" && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-amber-100 text-amber-700 border-amber-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          Idle
                        </span>
                      )}
                      {user.status === "Inactive" && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-gray-100 text-gray-500 border-gray-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                          Inactive
                        </span>
                      )}
                      {user.status === "Active" && (
                        <span className="text-xs text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                        <Clock size={11} />
                        {user.lastLogin === "Never" ? <span className="text-amber-500 font-medium">Never logged in</span> : user.lastLogin}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-1">
                        <button onClick={() => openEdit(user)}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-medium transition border border-blue-100">
                          <Edit size={12} /> Edit
                        </button>
                        <button onClick={() => setShowDeleteConfirm(user.id)}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium transition border border-red-100">
                          <Trash2 size={12} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-400">Showing {filteredUsers.length} user{filteredUsers.length !== 1 ? "s" : ""}</p>
          <div className="flex gap-3">
            <span className="text-xs text-gray-500">Total: <strong>{users.length}</strong></span>
            <span className="text-xs text-amber-600">Idle: <strong>{users.filter(u => u.status === "Idle").length}</strong></span>
            <span className="text-xs text-gray-500">Inactive: <strong>{users.filter(u => u.status === "Inactive").length}</strong></span>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      {showDeleteConfirm !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center"><Trash2 size={18} className="text-red-500" /></div>
              <div><h3 className="font-bold text-gray-800">Delete User Account</h3><p className="text-gray-500 text-xs">This action cannot be undone.</p></div>
            </div>
            <p className="text-sm text-gray-600 mb-5">Are you sure you want to permanently delete the account for <strong>{users.find(u => u.id === showDeleteConfirm)?.name}</strong>?</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteConfirm(null)} className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={() => handleDelete(showDeleteConfirm)} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl text-sm font-medium">Delete Account</button>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-5 bg-blue-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center"><Users size={18} className="text-white" /></div>
                <div>
                  <h3 className="font-bold text-white">{editUser ? "Edit User Account" : "Create New User"}</h3>
                  <p className="text-blue-200 text-xs">{editUser ? "Update user info and role assignment" : "New users are automatically set to Active"}</p>
                </div>
              </div>
              <button onClick={() => { setShowModal(false); setEditUser(null); }} className="p-2 hover:bg-white/10 rounded-lg text-white/80"><X size={18} /></button>
            </div>

            <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" value={formValue("name")} onChange={e => handleChange("name", e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Juan dela Cruz" />
                </div>
              </div>

              {/* Username */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Username</label>
                <div className="relative">
                  <Key size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" value={formValue("username")} onChange={e => handleChange("username", e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                    placeholder="e.g. teacher05" />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" value={formValue("email")} onChange={e => handleChange("email", e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="user@school.edu.ph" />
                </div>
              </div>

              {/* Password (new only) */}
              {!editUser && (
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Temporary Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Minimum 8 characters" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">User must change password on first login.</p>
                </div>
              )}

              {/* Role */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Role Assignment</label>
                <div className="grid grid-cols-3 gap-2">
                  {ROLES.map(r => {
                    const RoleIcon = roleIcons[r];
                    const isSelected = formValue("role") === r;
                    return (
                      <button key={r} type="button" onClick={() => handleChange("role", r)}
                        className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition text-xs font-semibold ${
                          isSelected ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-500 hover:border-blue-200"
                        }`}>
                        <RoleIcon size={18} />{r}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Permissions Preview */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-blue-700 mb-2">{currentRole} Permissions Preview</p>
                <ul className="space-y-1">
                  {PERMISSIONS[currentRole].map(p => (
                    <li key={p} className="flex items-start gap-2 text-xs text-blue-700">
                      <CheckCircle size={11} className="text-blue-500 mt-0.5 flex-shrink-0" />{p}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Status info — read only */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-center gap-2">
                <Info size={13} className="text-blue-500 flex-shrink-0" />
                <p className="text-xs text-blue-800">
                  {editUser
                    ? <>No badge is shown for normal accounts. A <strong>🟡 Idle</strong> badge appears after 30 days of no login. A <strong>⚫ Inactive</strong> badge appears after 60 days. Current flag: <strong>{editUser.status === "Active" ? "None (normal)" : editUser.status}</strong>.</>
                    : <>New accounts show no status badge — only their last login date. Badges appear automatically if the user becomes inactive.</>}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex gap-3 bg-gray-50">
              <button onClick={() => { setShowModal(false); setEditUser(null); }}
                className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-100 transition">Cancel</button>
              <button onClick={handleSave}
                className="flex-1 bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-xl text-sm font-medium transition shadow-sm">
                {editUser ? "Save Changes" : "Create User Account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
