export interface Survey {
  id: string;
  title: string;
  date: string;
  questions: SurveyQuestion[];
}

export interface SurveyQuestion {
  id: string;
  text: string;
  type: 'multiple-choice' | 'single-choice' | 'open' | 'rating' | 'boolean';
  options?: string[];
  required?: boolean;
}
