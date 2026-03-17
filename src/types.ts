export interface Question {
  type: 'mcq' | 'tf';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  answers: string[];
  isComplete: boolean;
}
