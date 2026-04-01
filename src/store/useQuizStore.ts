import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Quiz, User, GameSession, Participant } from '../types';

interface QuizState {
  quizzes: Quiz[];
  currentUser: User | null;
  currentGame: GameSession | null;
  
  // Auth actions
  setUser: (user: User | null) => void;
  
  // Quiz actions
  addQuiz: (quiz: Quiz) => void;
  getQuizByCode: (code: string) => Quiz | undefined;
  
  // Game actions
  joinGame: (code: string, playerName: string) => boolean;
  updateScore: (participantId: string, points: number, correct: boolean) => void;
  nextQuestion: () => void;
  endGame: () => void;
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      quizzes: [
        {
          id: '1',
          title: 'Web Dev Mastery',
          description: 'A challenge for the modern web developer.',
          category: 'Technology',
          code: '123456',
          creatorId: 'admin',
          createdAt: Date.now(),
          questions: [
            {
              id: 'q1',
              text: 'What is the capital of France?',
              type: 'mcq',
              options: ['London', 'Berlin', 'Paris', 'Madrid'],
              correctAnswer: 'Paris',
              timeLimit: 15,
              points: 100
            },
            {
              id: 'q2',
              text: 'React 19 was released in 2024.',
              type: 'boolean',
              options: ['True', 'False'],
              correctAnswer: 'True',
              timeLimit: 10,
              points: 50
            },
            {
              id: 'q3',
              text: 'Which hook is used for side effects in React?',
              type: 'short',
              correctAnswer: 'useEffect',
              timeLimit: 20,
              points: 150
            }
          ]
        }
      ],
      currentUser: {
        id: 'user1',
        name: 'Alex Developer',
        email: 'alex@example.com',
        avatar: 'https://i.pravatar.cc/150?img=12',
        xp: 1250,
        badges: ['Early Bird', 'Quiz Master'],
        quizzesPlayed: 12,
        quizzesCreated: 2
      },
      currentGame: null,

      setUser: (user) => set({ currentUser: user }),
      
      addQuiz: (quiz) => set((state) => ({ quizzes: [quiz, ...state.quizzes] })),
      
      getQuizByCode: (code) => get().quizzes.find((q) => q.code === code),
      
      joinGame: (code, playerName) => {
        const quiz = get().quizzes.find((q) => q.code === code);
        if (!quiz) return false;
        
        const newParticipant: Participant = {
          id: Math.random().toString(36).substr(2, 9),
          name: playerName,
          score: 0,
          streak: 0,
          lastAnswerCorrect: null
        };

        set({
          currentGame: {
            quizId: quiz.id,
            code: quiz.code,
            currentQuestionIndex: 0,
            participants: [newParticipant],
            status: 'playing'
          }
        });
        return true;
      },

      updateScore: (participantId, points, correct) => {
        set((state) => {
          if (!state.currentGame) return state;
          
          const updatedParticipants = state.currentGame.participants.map((p) => {
            if (p.id === participantId) {
              return {
                ...p,
                score: p.score + points,
                streak: correct ? p.streak + 1 : 0,
                lastAnswerCorrect: correct
              };
            }
            return p;
          });

          return {
            currentGame: {
              ...state.currentGame,
              participants: updatedParticipants
            }
          };
        });
      },

      nextQuestion: () => {
        set((state) => {
          if (!state.currentGame) return state;
          const quiz = state.quizzes.find(q => q.id === state.currentGame?.quizId);
          if (!quiz) return state;

          const isLastQuestion = state.currentGame.currentQuestionIndex === quiz.questions.length - 1;
          
          if (isLastQuestion) {
            return {
              currentGame: {
                ...state.currentGame,
                status: 'ended'
              }
            };
          }

          return {
            currentGame: {
              ...state.currentGame,
              currentQuestionIndex: state.currentGame.currentQuestionIndex + 1
            }
          };
        });
      },

      endGame: () => set({ currentGame: null })
    }),
    {
      name: 'assai-quiz-storage',
    }
  )
);