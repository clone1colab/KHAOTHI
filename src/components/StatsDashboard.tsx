import React, { useState } from "react";
import { StudentRecord } from "../types";
import { getStats } from "../data";
import { Award, Users, Trophy, Percent, TrendingUp, BarChart3, Sparkles, Medal } from "lucide-react";

interface StatsDashboardProps {
  students: StudentRecord[];
}

export default function StatsDashboard({ students }: StatsDashboardProps) {
  const stats = getStats(students);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Group scores into ranges
  const ranges = [
    { label: "0 - 300", min: 0, max: 300, color: "bg-rose-500", svgColor: "#f43f5e" },
    { label: "301 - 500", min: 301, max: 500, color: "bg-orange-500", svgColor: "#f97316" },
    { label: "501 - 700", min: 501, max: 700, color: "bg-amber-500", svgColor: "#f59e0b" },
    { label: "701 - 850", min: 701, max: 850, color: "bg-emerald-500", svgColor: "#10b981" },
    { label: "851 - 1000", min: 851, max: 1000, color: "bg-blue-500", svgColor: "#3b82f6" },
  ];

  const distribution = ranges.map(range => {
    const count = students.filter(s => s.score >= range.min && s.score <= range.max).length;
    const percentage = students.length > 0 ? (count / students.length) * 100 : 0;
    return { ...range, count, percentage };
  });

  const maxDistributionCount = Math.max(...distribution.map(d => d.count), 1);

  // Get Top 5 high scorers
  const topStudents = [...students]
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, 5);

  const passRatePercentage = students.length > 0 ? Math.round((stats.passCount / stats.totalParticipants) * 100) : 0;

  // Pie chart calculation
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (passRatePercentage / 100) * circumference;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Column 1: Main statistics card */}
      <div className="lg:col-span-2 space-y-6">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="backdrop-blur-2xl bg-white/5 border border-white/10 p-4 rounded-2xl shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Tổng Thí Sinh</span>
              <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-white font-mono">{stats.totalParticipants}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Thí sinh đã nộp bài</p>
            </div>
          </div>

          <div className="backdrop-blur-2xl bg-white/5 border border-white/10 p-4 rounded-2xl shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Điểm Trung Bình</span>
              <div className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-white font-mono">{stats.averageScore}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Điểm trên thang 1000</p>
            </div>
          </div>

          <div className="backdrop-blur-2xl bg-white/5 border border-white/10 p-4 rounded-2xl shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Điểm Cao Nhất</span>
              <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
                <Trophy className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-white font-mono">{stats.highestScore}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Xếp hạng Xuất sắc</p>
            </div>
          </div>

          <div className="backdrop-blur-2xl bg-white/5 border border-white/10 p-4 rounded-2xl shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Điểm Thấp Nhất</span>
              <div className="p-1.5 bg-rose-500/10 text-rose-400 rounded-lg border border-rose-500/20">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-white font-mono">{stats.lowestScore}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Mốc tối thiểu đạt được</p>
            </div>
          </div>
        </div>

        {/* Grade Distribution SVG Chart */}
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              <h3 className="font-bold text-white">Biểu đồ Phổ điểm (Grade Distribution)</h3>
            </div>
            <span className="text-xs text-slate-400">Đơn vị: Thí sinh</span>
          </div>

          {/* Clean Custom SVG Bar Chart */}
          <div className="relative w-full h-64 flex flex-col justify-between">
            <div className="flex-1 flex items-end gap-3 sm:gap-6 px-4">
              {distribution.map((dist, idx) => {
                const heightPercentage = (dist.count / maxDistributionCount) * 80; // keep max at 80% to leave room for values
                const isHovered = hoveredBar === idx;

                return (
                  <div 
                    key={dist.label}
                    className="flex-1 flex flex-col items-center group cursor-pointer"
                    onMouseEnter={() => setHoveredBar(idx)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {/* Count Indicator */}
                    <div className={`text-xs font-bold font-mono transition-all duration-200 mb-2 ${isHovered ? "scale-110 text-white" : "text-slate-400"}`}>
                      {dist.count}
                    </div>

                    {/* Bar Graphic */}
                    <div className="w-full relative rounded-t-lg overflow-hidden bg-white/5 h-48 flex items-end">
                      <div 
                        className="w-full transition-all duration-500 ease-out rounded-t-md relative"
                        style={{ 
                          height: `${heightPercentage || 5}%`,
                          backgroundColor: dist.svgColor,
                          opacity: hoveredBar === null || isHovered ? 1 : 0.65,
                          transform: isHovered ? "scaleY(1.03)" : "scaleY(1)",
                          transformOrigin: "bottom"
                        }}
                      >
                        {/* Shimmer Highlight */}
                        <div className="absolute inset-x-0 top-0 h-1 bg-white/20"></div>
                      </div>
                    </div>

                    {/* X-Axis Label */}
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-400 mt-2.5 whitespace-nowrap">
                      {dist.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Custom Legend/Tooltips */}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap justify-center gap-4 text-xs text-slate-400">
              {distribution.map((dist) => (
                <div key={dist.label} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: dist.svgColor }}></span>
                  <span className="font-semibold text-slate-300">{dist.label}:</span>
                  <span className="font-mono text-white">{dist.count} em ({Math.round(dist.percentage)}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Column 2: Pass/Fail and Top Leaderboard */}
      <div className="space-y-6">
        {/* Pass Rate Gauge */}
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl flex flex-col items-center text-center justify-between min-h-[220px]">
          <div className="w-full flex items-center gap-2 mb-4 text-left">
            <Percent className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white">Tỷ Lệ Đạt (Pass Rate)</h3>
          </div>

          <div className="relative flex items-center justify-center">
            {/* SVG Donut */}
            <svg className="w-32 h-32 transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="64"
                cy="64"
                r={radius}
                className="stroke-white/5"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Highlight circle */}
              <circle
                cx="64"
                cy="64"
                r={radius}
                className="stroke-emerald-500 transition-all duration-1000 ease-out"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-white font-mono">{passRatePercentage}%</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Đạt (Score &ge; 500)</span>
            </div>
          </div>

          <div className="w-full flex justify-around mt-4 pt-4 border-t border-white/10 text-xs">
            <div className="text-center">
              <span className="block font-bold text-emerald-400 font-mono text-base">{stats.passCount}</span>
              <span className="text-slate-400 font-medium">Đạt yêu cầu</span>
            </div>
            <div className="w-[1px] bg-white/10 h-8"></div>
            <div className="text-center">
              <span className="block font-bold text-rose-400 font-mono text-base">{stats.failCount}</span>
              <span className="text-slate-400 font-medium">Cần nỗ lực thêm</span>
            </div>
          </div>
        </div>

        {/* Golden Leaderboard */}
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-white">Top 5 Thí Sinh Cao Điểm Nhất</h3>
          </div>

          <div className="space-y-3">
            {topStudents.map((student, index) => {
              const rankIcons = [
                <Medal className="w-5 h-5 text-amber-400 shrink-0" />,
                <Medal className="w-5 h-5 text-slate-400 shrink-0" />,
                <Medal className="w-5 h-5 text-amber-700 shrink-0" />,
              ];

              return (
                <div 
                  key={student.id} 
                  className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-200 ${
                    index === 0 
                      ? "bg-amber-500/10 border-amber-500/25" 
                      : index === 1 
                      ? "bg-white/5 border-white/10"
                      : "bg-white/5 border border-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-6 flex justify-center shrink-0">
                      {index < 3 ? rankIcons[index] : <span className="font-mono text-xs font-bold text-slate-400">#{index + 1}</span>}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-xs text-white truncate">{student.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono truncate">{student.email}</p>
                    </div>
                  </div>
                  
                  <div className="text-right shrink-0">
                    <span className="font-mono font-extrabold text-white text-sm">
                      {student.score}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">/1000</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
