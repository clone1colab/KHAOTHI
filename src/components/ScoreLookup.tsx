import React, { useState } from "react";
import { StudentRecord } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Search, Mail, User, Clock, Award, CheckCircle2, XCircle, AlertCircle, HelpCircle } from "lucide-react";

interface ScoreLookupProps {
  students: StudentRecord[];
}

export default function ScoreLookup({ students }: ScoreLookupProps) {
  const [emailQuery, setEmailQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (email: string) => {
    const targetEmail = email.trim().toLowerCase();
    const result = students.find(s => s.email.toLowerCase() === targetEmail);
    
    if (result) {
      setSelectedStudent(result);
    } else {
      setSelectedStudent(null);
    }
    
    setHasSearched(true);
  };

  const getMotivationalMessage = (score: number, max: number, name: string) => {
    const percentage = (score / max) * 100;
    if (percentage >= 90) return `Chúc mừng ${name}! Bạn đã đạt kết quả xuất sắc tuyệt đỉnh, đứng ở vị trí cao nhất của kỳ thi năm nay. Giữ vững phong độ này nhé!`;
    if (percentage >= 80) return `Tuyệt vời ${name}! Kết quả của bạn rất cao và thể hiện sự chuẩn bị cực kỳ chu đáo. Chúc bạn tiếp tục gặt hái thêm nhiều thành công!`;
    if (percentage >= 50) return `Chúc mừng ${name}! Bạn đã vượt qua bài thi với kết quả tốt. Đây là phần thưởng xứng đáng cho sự cố gắng học tập của bạn!`;
    return `Chào ${name}, kết quả lần này của bạn chưa đủ để vượt qua kỳ thi (mốc 500đ). Đừng nản lòng, hãy xem đây là cơ hội rèn luyện để bứt phá ở kỳ thi tới nhé!`;
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Search Input Card */}
      <div className="backdrop-blur-2xl bg-white/5 border border-white/10 p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        {/* Decorative corner background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl -mr-6 -mt-6"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl -ml-6 -mb-6"></div>

        <div className="text-center mb-6 relative">
          <h3 className="text-xl font-extrabold text-white">Cổng Nhập Thông Tin Tra Cứu</h3>
          <p className="text-xs text-slate-400 mt-1">
            Nhập chính xác tài khoản Gmail của thí sinh để kết xuất bảng điểm & chứng nhận chính thức.
          </p>
        </div>

        {/* Input area */}
        <div className="relative">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={emailQuery}
                onChange={(e) => setEmailQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch(emailQuery);
                }}
                placeholder="Nhập địa chỉ Gmail chính xác của bạn..."
                className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition-all duration-200"
              />
            </div>
            
            <button
              onClick={() => handleSearch(emailQuery)}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-150 cursor-pointer flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Tra Cứu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Rendering */}
      <AnimatePresence mode="wait">
        {hasSearched && (
          selectedStudent ? (
            <motion.div
              key="found"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              {/* Main Score Result Card */}
              <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
                {/* Header Gradient */}
                <div className={`p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 ${
                  selectedStudent.score >= 500 
                    ? "bg-gradient-to-r from-emerald-600/90 to-teal-500/90" 
                    : "bg-gradient-to-r from-rose-600/90 to-orange-500/90"
                }`}>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md border border-white/10">
                      {selectedStudent.score >= 500 ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-base tracking-tight uppercase">KẾT QUẢ TRA CỨU ĐIỂM THI</h4>
                      <p className="text-[10px] opacity-80 uppercase font-semibold tracking-wider font-mono">
                        Mã kết quả: #{selectedStudent.id}
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md text-xs font-bold uppercase tracking-wider border border-white/10">
                    {selectedStudent.score >= 500 ? "ĐẠT (PASSED)" : "CHƯA ĐẠT"}
                  </div>
                </div>

                {/* Candidate Information Grid */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left: General Info */}
                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Họ và Tên Thí Sinh</span>
                        <div className="flex items-center gap-2.5 mt-1">
                          <User className="w-4.5 h-4.5 text-blue-400" />
                          <span className="font-extrabold text-white text-lg italic">{selectedStudent.name}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Địa Chỉ Gmail</span>
                        <div className="flex items-center gap-2.5 mt-1">
                          <Mail className="w-4.5 h-4.5 text-blue-400" />
                          <span className="font-mono text-sm text-slate-300">{selectedStudent.email}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Thời Gian Nộp Bài</span>
                        <div className="flex items-center gap-2.5 mt-1">
                          <Clock className="w-4.5 h-4.5 text-blue-400" />
                          <span className="font-mono text-sm text-slate-300">{selectedStudent.timestamp}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Numeric Score Radial Indicator */}
                    <div className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl border border-white/10">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Đánh Giá Kết Quả</span>
                      
                      <div className="relative w-28 h-28 flex items-center justify-center">
                        {/* Circle background */}
                        <svg className="w-28 h-28 transform -rotate-90">
                          <circle cx="56" cy="56" r="46" className="stroke-white/5" strokeWidth="6" fill="transparent" />
                          <circle 
                            cx="56" 
                            cy="56" 
                            r="46" 
                            className={selectedStudent.score >= 500 ? "stroke-emerald-500" : "stroke-rose-500"} 
                            strokeWidth="6" 
                            strokeDasharray={2 * Math.PI * 46} 
                            strokeDashoffset={2 * Math.PI * 46 - (selectedStudent.score / selectedStudent.maxScore) * (2 * Math.PI * 46)}
                            strokeLinecap="round"
                            fill="transparent" 
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-3xl font-black text-white font-mono leading-none">{selectedStudent.score}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">/ {selectedStudent.maxScore}</span>
                        </div>
                      </div>

                      <div className="mt-4 text-center">
                        <span className="text-xs font-medium text-slate-400">Tỷ lệ hoàn thành: </span>
                        <span className="text-xs font-extrabold text-blue-400 font-mono">
                          {Math.round((selectedStudent.score / selectedStudent.maxScore) * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Motivational Quote */}
                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-xs text-slate-300 leading-relaxed italic flex gap-3 items-start">
                    <Award className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <span>{getMotivationalMessage(selectedStudent.score, selectedStudent.maxScore, selectedStudent.name)}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="not-found"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="backdrop-blur-2xl bg-white/5 border border-white/10 p-8 rounded-3xl shadow-2xl text-center space-y-4"
            >
              <div className="mx-auto w-14 h-14 bg-rose-500/10 text-rose-400 rounded-full flex items-center justify-center border border-rose-500/25">
                <AlertCircle className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-extrabold text-white text-lg">Không tìm thấy kết quả thí sinh</h4>
                <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                  Địa chỉ Gmail <span className="font-mono font-bold text-blue-400">{emailQuery}</span> không khớp với bất kỳ dữ liệu nào trong hệ thống khảo thí của chúng tôi.
                </p>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl max-w-sm mx-auto text-left space-y-2">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <HelpCircle className="w-3.5 h-3.5 text-blue-400" /> Lời khuyên hỗ trợ:
                </p>
                <ul className="text-[10px] text-slate-400 space-y-1.5 font-medium list-disc pl-3">
                  <li>Đảm bảo bạn nhập chính xác địa chỉ Gmail đã sử dụng để nộp bài.</li>
                  <li>Kiểm tra xem email có chứa ký tự hoa/thường không chính xác hoặc thừa khoảng trắng không.</li>
                  <li>Nếu bạn chắc chắn địa chỉ Gmail đúng mà không có kết quả, hãy liên hệ ban tổ chức để được hỗ trợ kiểm tra lại dữ liệu gốc.</li>
                </ul>
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  );
}
