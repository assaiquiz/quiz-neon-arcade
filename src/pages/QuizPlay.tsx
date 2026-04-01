import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuizStore } from '../store/useQuizStore';
import { useNavigate } from 'react-router-dom';
import { Timer, Trophy, CheckCircle2, XCircle, ArrowRight, Home, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

const QuizPlay = () => {
  const { currentGame, quizzes, updateScore, nextQuestion, endGame } = useQuizStore();
  const navigate = useNavigate();
  
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [shortAnswer, setShortAnswer] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  if (!currentGame) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <p className="text-xl text-gray-400">No active game session found.</p>
        <button 
          onClick={() => navigate('/join')}
          className="bg-purple-600 px-6 py-2 rounded-lg font-bold"
        >
          Join a Game
        </button>
      </div>
    );
  }

  const quiz = quizzes.find((q) => q.id === currentGame.quizId);
  if (!quiz) return null;

  const currentQuestion = quiz.questions[currentGame.currentQuestionIndex];
  const isEnded = currentGame.status === 'ended';

  useEffect(() => {
    if (isEnded) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#9333ea', '#3b82f6', '#ec4899']
      });
      return;
    }

    setTimeLeft(currentQuestion.timeLimit);
    setSelectedOption(null);
    setShortAnswer('');
    setIsAnswered(false);
    setShowFeedback(false);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentGame.currentQuestionIndex, isEnded]);

  const handleTimeUp = () => {
    if (!isAnswered) {
      handleAnswer('');
    }
  };

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    setIsAnswered(true);
    setSelectedOption(answer);
    
    const correct = answer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim();
    setIsCorrect(correct);
    
    // Calculate points based on speed
    const speedBonus = Math.floor((timeLeft / currentQuestion.timeLimit) * 50);
    const finalPoints = correct ? currentQuestion.points + speedBonus : 0;
    
    updateScore(currentGame.participants[0].id, finalPoints, correct);
    
    setTimeout(() => {
      setShowFeedback(true);
    }, 500);
  };

  const handleNext = () => {
    nextQuestion();
  };

  const handleFinish = () => {
    endGame();
    navigate('/');
  };

  if (isEnded) {
    const participant = currentGame.participants[0];
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-[3rem] shadow-2xl"
        >
          <Trophy className="mx-auto text-yellow-400 mb-6" size={80} />
          <h1 className="text-4xl md:text-6xl font-black mb-4">QUIZ FINISHED!</h1>
          <p className="text-2xl text-purple-400 mb-8 font-bold">{quiz.title}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <p className="text-gray-400 text-sm mb-1 uppercase tracking-widest">Final Score</p>
              <p className="text-5xl font-black text-white">{participant.score}</p>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <p className="text-gray-400 text-sm mb-1 uppercase tracking-widest">Streak</p>
              <p className="text-5xl font-black text-pink-500">{participant.streak} 🔥</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleFinish}
              className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white px-10 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all"
            >
              <Home className="mr-2" size={20} />
              Back to Home
            </button>
            <button
              onClick={() => navigate('/leaderboard')}
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all"
            >
              <Trophy className="mr-2 text-yellow-500" size={20} />
              Leaderboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Quiz Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className="bg-purple-600 px-4 py-2 rounded-xl font-bold">
            Question {currentGame.currentQuestionIndex + 1}/{quiz.questions.length}
          </div>
          <div className="text-gray-400 font-medium truncate max-w-[150px] md:max-w-none">
            {quiz.title}
          </div>
        </div>
        <div className={`flex items-center space-x-2 px-6 py-2 rounded-xl font-mono text-xl font-bold transition-all duration-300 ${
          timeLeft <= 5 ? 'bg-red-500 animate-pulse text-white scale-110' : 'bg-white/10 text-purple-400'
        }`}>
          <Timer size={24} />
          <span>{timeLeft}s</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-3 bg-white/5 rounded-full mb-12 overflow-hidden border border-white/5">
        <motion.div 
          className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentGame.currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        {!showFeedback ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] shadow-xl text-center">
              {currentQuestion.image && (
                <img 
                  src={currentQuestion.image} 
                  alt="Question" 
                  className="w-full max-h-64 object-cover rounded-2xl mb-8 border border-white/10 mx-auto"
                />
              )}
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                {currentQuestion.text}
              </h2>
            </div>

            {currentQuestion.type === 'mcq' || currentQuestion.type === 'boolean' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options?.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(option)}
                    disabled={isAnswered}
                    className={`p-6 rounded-2xl text-xl font-bold text-left transition-all border-2 flex items-center justify-between group ${
                      selectedOption === option 
                        ? 'bg-purple-600 border-purple-400 shadow-lg shadow-purple-600/30' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-purple-500/50'
                    }`}
                  >
                    <span className="flex-grow">{option}</span>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors ${
                       selectedOption === option ? 'bg-white/20 border-white/40' : 'bg-black/20 border-white/10 group-hover:border-purple-500/50'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="max-w-2xl mx-auto w-full">
                <div className="relative">
                  <input
                    type="text"
                    value={shortAnswer}
                    onChange={(e) => setShortAnswer(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAnswer(shortAnswer)}
                    disabled={isAnswered}
                    placeholder="Type your answer here..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  />
                  <button
                    onClick={() => handleAnswer(shortAnswer)}
                    disabled={isAnswered || !shortAnswer}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-purple-600 p-3 rounded-xl hover:bg-purple-700 disabled:opacity-50 transition-all"
                  >
                    <Send size={24} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-12 rounded-[3rem] border-4 text-center shadow-2xl ${
              isCorrect 
                ? 'bg-green-500/20 border-green-500' 
                : 'bg-red-500/20 border-red-500'
            }`}
          >
            {isCorrect ? (
              <>
                <div className="bg-green-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/40">
                  <CheckCircle2 className="text-white" size={60} />
                </div>
                <h3 className="text-5xl font-black text-green-500 mb-4">CORRECT!</h3>
                <p className="text-2xl font-bold text-white mb-2">Awesome speed! +{currentQuestion.points + Math.floor((timeLeft / currentQuestion.timeLimit) * 50)} pts</p>
                <p className="text-gray-400">Current Streak: {currentGame.participants[0].streak} 🔥</p>
              </>
            ) : (
              <>
                <div className="bg-red-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-500/40">
                  <XCircle className="text-white" size={60} />
                </div>
                <h3 className="text-5xl font-black text-red-500 mb-4">INCORRECT</h3>
                <p className="text-2xl font-bold text-white mb-4 italic">The correct answer was: <span className="underline">{currentQuestion.correctAnswer}</span></p>
                <p className="text-gray-400">Streak reset 😢</p>
              </>
            )}

            <button
              onClick={handleNext}
              className="mt-12 bg-white text-black px-12 py-4 rounded-full font-black text-xl flex items-center justify-center mx-auto hover:bg-gray-200 transition-all shadow-xl"
            >
              {currentGame.currentQuestionIndex === quiz.questions.length - 1 ? 'See Results' : 'Next Question'}
              <ArrowRight className="ml-2" size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuizPlay;