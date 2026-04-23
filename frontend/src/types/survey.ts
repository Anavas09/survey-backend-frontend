export interface Survey {
  id: string;
  title: string;
  date: string;
  questions: SurveyQuestion[];
}

export interface SurveyQuestion {
  id: string;
  text: string;
  type: 'multiple-choice' | 'single-choice' | 'open' | 'rating' | 'boolean' | 'date' | 'slider' | 'linear-scale' | 'dropdown' | 'number' | 'time' | 'ranking' | 'matrix';
  options?: string[];
  required?: boolean;
  min?: number;
  max?: number;
  rows?: string[];
  cols?: string[];
}
