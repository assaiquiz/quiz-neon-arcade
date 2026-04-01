export type QuestionType = 'mcq' | 'boolean' | 'short';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
  correctAnswer: string;
  timeLimit: number; // in seconds
  points: number;
  image?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  category: string;
  questions: Question[];
  creatorId: string;
  code: string;
  createdAt: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  xp: number;
  badges: string[];
  quizzesPlayed: number;
  quizzesCreated: number;
}

export interface Participant {
  id: string;
  name: string;
  score: number;
  streak: number;
  lastAnswerCorrect: boolean | null;
}

export interface GameSession {
  quizId: string;
  code: string;
  currentQuestionIndex: number;
  participants: Participant[];
  status: 'waiting' | 'playing' | 'ended';
}