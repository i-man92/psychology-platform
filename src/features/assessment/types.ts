export interface AssessmentPackage {
  id: string;
  name: string;
  description?: string;
  duration: number;
  questions: string[];
  options: string[];
  calculateScore: (answers: number[]) => number;
  interpret: (score: number) => string;
  getCharts?: (score: number) => any;
}
