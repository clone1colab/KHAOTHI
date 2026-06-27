export interface StudentRecord {
  id: string; // generate unique id or use email
  timestamp: string;
  email: string;
  score: number; // raw numeric score, e.g. 425
  maxScore: number; // e.g. 1000
  name: string;
}

export interface ExamStats {
  totalParticipants: number;
  averageScore: number;
  highestScore: number;
  lowestScore: number;
  passCount: number; // score >= 500
  failCount: number; // score < 500
}
