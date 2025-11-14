
export interface Question {
  id: number;
  header: string;
  statement: string;
  options: string[];
  answer: 'A' | 'B' | 'C' | 'D' | 'E';
}
