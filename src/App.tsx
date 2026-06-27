import React, { useState, useEffect } from "react";
import { StudentRecord } from "./types";
import { DEFAULT_STUDENTS } from "./data";
import ScoreLookup from "./components/ScoreLookup";
import StatsDashboard from "./components/StatsDashboard";
import { motion, AnimatePresence } from "motion/react";
import { Search, BarChart3, GraduationCap, Heart, Globe, RefreshCw } from "lucide-react";

export default function App() {
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [activeTab, setActiveTab] = useState<"lookup" | "stats">("lookup");
  const [isInitialized, setIsInitialized] = useState(false);

  // Load students from localStorage or use defaults
  useEffect(() => {
    try {
      const stored = localStorage.getItem("student_records");
      if (stored) {
        setStudents(JSON.parse(stored));
      } else {
        setStudents(DEFAULT_STUDENTS);
        localStorage.setItem("student_records", JSON.stringify(DEFAULT_STUDENTS));
      }
    } catch (e) {
      console.error("Failed to load records from local storage", e);
      setStudents(DEFAULT_STUDENTS);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
          <p className="text-sm font-semibold text-slate-400 font-sans">Đang tải cơ sở dữ liệu khảo thí...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 flex flex-col justify-between relative overflow-hidden" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Animated-like Mesh Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-fuchsia-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Top Navigation & Brand Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#0f172a]/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo / Brand */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-blue-400 shadow-xl">
                <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400 tracking-tight leading-tight uppercase">
                  STUDYCHILL
                </h1>
                <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">
                  Cổng Tra cứu Điểm thi
                </p>
              </div>
            </div>

            {/* Desktop Tabs switch */}
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 p-1.5 rounded-2xl">
              <button
                onClick={() => setActiveTab("lookup")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === "lookup" 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30" 
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Search className="w-4 h-4" />
                <span>Tra Cứu</span>
              </button>

              <button
                onClick={() => setActiveTab("stats")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === "stats" 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30" 
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Thống Kê</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {activeTab === "lookup" && <ScoreLookup students={students} />}
            {activeTab === "stats" && <StatsDashboard students={students} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer copyright */}
      <footer className="bg-slate-950/20 border-t border-white/5 py-6 text-center z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            <span>STUDYCHILL © 2026. Bảo mật kết quả học viên tuyệt đối.</span>
          </div>
          <div className="flex items-center gap-1">
            <span>Hệ thống phát triển với</span>
            <Heart className="w-3.5 h-3.5 text-rose-500/80 fill-rose-500/80" />
            <span>bởi Đội ngũ kỹ thuật</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
