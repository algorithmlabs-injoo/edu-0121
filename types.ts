
export interface StudentProfile {
  name: string;
  mbti: string;
  holland: string;
  majorGpa: number;
  totalGpa: number;
  keySubjects: string[];
}

export interface Recommendation {
  jobTitle: string;
  ncsCode?: string;
  onetCode?: string;
  matchScore: number;
  reason: string;
  strengths: string[];
  weaknesses: string[];
  targetCompanies: string[];
}

export interface ConsultationResponse {
  professorAdvice: string;
  recommendations: Recommendation[];
}
