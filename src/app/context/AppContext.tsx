import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";

type Role = "admin" | "teacher" | "registrar" | null;

export interface PromotionRecord {
  id: string;
  fromSection: string;
  toGrade: number;
  studentCount: number;
  promotedBy: string;
  date: string;
  status: "Completed" | "Pending Review";
  students: string[];
}

export interface Toast {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
}

export interface SecurityNotif {
  id: string;
  icon: string;
  text: string;
  time: string;
}

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 5 * 60 * 1000; // 5 minutes

interface AppContextType {
  role: Role;
  username: string;
  setRole: (role: Role) => void;
  setUsername: (name: string) => void;
  logout: () => void;
  promotionHistory: PromotionRecord[];
  addPromotion: (record: PromotionRecord) => void;
  // Toast
  toasts: Toast[];
  showToast: (type: Toast["type"], message: string) => void;
  dismissToast: (id: string) => void;
  // Dark mode
  darkMode: boolean;
  toggleDarkMode: () => void;
  // Profile photo
  profilePhoto: string | null;
  setProfilePhoto: (photo: string | null) => void;
  // Notifications read state
  readNotifs: number[];
  markAllRead: () => void;
  markOneRead: (id: number) => void;
  // Lockout
  loginAttempts: number;
  lockoutUntil: number | null;
  recordFailedAttempt: () => void;
  resetAttempts: () => void;
  // Security notifications
  securityNotifs: SecurityNotif[];
}

const AppContext = createContext<AppContextType>({
  role: null, username: "",
  setRole: () => {}, setUsername: () => {}, logout: () => {},
  promotionHistory: [], addPromotion: () => {},
  toasts: [], showToast: () => {}, dismissToast: () => {},
  darkMode: false, toggleDarkMode: () => {},
  profilePhoto: null, setProfilePhoto: () => {},
  readNotifs: [], markAllRead: () => {}, markOneRead: () => {},
  loginAttempts: 0, lockoutUntil: null,
  recordFailedAttempt: () => {}, resetAttempts: () => {},
  securityNotifs: [],
});

const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>(null);
  const [username, setUsername] = useState("");
  const [promotionHistory, setPromotionHistory] = useState<PromotionRecord[]>([
    { id: "PR-001", fromSection: "7-Star", toGrade: 8, studentCount: 42, promotedBy: "Mr. Ramon Dela Cruz", date: "2025-04-02", status: "Completed", students: ["Maria Santos", "Juan dela Cruz", "Sofia Villanueva"] },
    { id: "PR-002", fromSection: "8-Silver", toGrade: 9, studentCount: 37, promotedBy: "Ms. Linda Fernandez", date: "2025-04-02", status: "Completed", students: ["Ana Reyes", "Carlo Mendoza"] },
  ]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [readNotifs, setReadNotifs] = useState<number[]>([]);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState<number | null>(null);
  const [securityNotifs, setSecurityNotifs] = useState<SecurityNotif[]>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Session timeout
  const resetTimer = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (role) {
      timeoutRef.current = setTimeout(() => {
        setRole(null);
        setUsername("");
        showToast("warning", "Session expired due to inactivity. Please log in again.");
      }, SESSION_TIMEOUT_MS);
    }
  }, [role]);

  useEffect(() => {
    const events = ["mousedown", "keydown", "scroll", "touchstart"];
    events.forEach(e => window.addEventListener(e, resetTimer));
    resetTimer();
    return () => {
      events.forEach(e => window.removeEventListener(e, resetTimer));
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [resetTimer]);

  // Dark mode apply
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const logout = () => { setRole(null); setUsername(""); setReadNotifs([]); };
  const addPromotion = (record: PromotionRecord) => setPromotionHistory(prev => [record, ...prev]);

  const recordFailedAttempt = useCallback(() => {
    setLoginAttempts(prev => {
      const next = prev + 1;
      if (next >= MAX_ATTEMPTS) {
        const until = Date.now() + LOCKOUT_MS;
        setLockoutUntil(until);
        const notif: SecurityNotif = {
          id: Math.random().toString(36).slice(2),
          icon: "🔒",
          text: `Account temporarily locked after ${MAX_ATTEMPTS} failed login attempts. Lockout expires in 5 minutes.`,
          time: new Date().toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit" }),
        };
        setSecurityNotifs(prev => [notif, ...prev].slice(0, 10));
      }
      return next;
    });
  }, []);

  const resetAttempts = useCallback(() => {
    setLoginAttempts(0);
    setLockoutUntil(null);
  }, []);

  const showToast = useCallback((type: Toast["type"], message: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const dismissToast = (id: string) => setToasts(prev => prev.filter(t => t.id !== id));
  const toggleDarkMode = () => setDarkMode(d => !d);
  const markAllRead = () => setReadNotifs([1, 2, 3, 4, 5]);
  const markOneRead = (id: number) => setReadNotifs(prev => prev.includes(id) ? prev : [...prev, id]);

  return (
    <AppContext.Provider value={{
      role, username, setRole, setUsername, logout,
      promotionHistory, addPromotion,
      toasts, showToast, dismissToast,
      darkMode, toggleDarkMode,
      profilePhoto, setProfilePhoto,
      readNotifs, markAllRead, markOneRead,
      loginAttempts, lockoutUntil, recordFailedAttempt, resetAttempts,
      securityNotifs,
    }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className={`pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl shadow-2xl border text-sm font-medium min-w-[280px] max-w-[360px] animate-slide-in ${
            t.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-800" :
            t.type === "error" ? "bg-red-50 border-red-200 text-red-800" :
            t.type === "warning" ? "bg-amber-50 border-amber-200 text-amber-800" :
            "bg-blue-50 border-blue-200 text-blue-800"
          }`}>
            <span className="text-base mt-0.5 flex-shrink-0">
              {t.type === "success" ? "✅" : t.type === "error" ? "❌" : t.type === "warning" ? "⚠️" : "ℹ️"}
            </span>
            <span className="flex-1 leading-snug">{t.message}</span>
            <button onClick={() => dismissToast(t.id)} className="text-gray-400 hover:text-gray-600 ml-1 flex-shrink-0">✕</button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() { return useContext(AppContext); }
