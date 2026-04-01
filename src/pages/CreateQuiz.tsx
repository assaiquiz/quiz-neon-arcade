import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Save, Image as ImageIcon, Timer, Brain, Sparkles, X } from 'lucide-react';
import { useQuizStore } from '../store/useQuizStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Question, QuestionType } from '../types';

const CreateQuiz = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState<Partial<Question>[]>([]);
  const addQuiz = useQuizStore((state) => state.addQuiz);
  const navigate = useNavigate();

  const addQuestion = (type: QuestionType = 'mcq') => {
    const newQuestion: Partial<Question> = {
      id: Math.random().toString(36).substr(2, 9),
      text: '',
      type,
      options: type === 'mcq' ? ['', '', '', ''] : type === 'boolean' ? ['True', 'False'] : undefined,
      correctAnswer: '',
      timeLimit: 20,
      points: 100
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, ...updates } : q));
  };

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const handleSave = () => {
    if (!title || questions.length === 0) {
      toast.error('Please add a title and at least one question');
      return;
    }

    // Basic validation for questions
    const isValid = questions.every(q => {
      const basic = q.text && q.correctAnswer;
      if (q.type === 'mcq') return basic && q.options?.every(opt => opt !== '');
      return basic;
    });

    if (!isValid) {
      toast.error('Please complete all questions and ensure correct answers are set');
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    
    addQuiz({
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      category: 'Custom',
      code,
      creatorId: 'user1',
      createdAt: Date.now(),
      questions: questions as Question[]
    });

    toast.success(`Quiz created! Your code is ${code}`);
    navigate('/dashboard');
  };

  const generateAIQuestions = () => {
    toast.info("AI Generation started... (Simulated)");
    setTimeout(() => {
      const mockQuestions: Partial<Question>[] = [
        {
          id: 'ai-1',
          text: 'What is the most popular programming language in 2024?',
          type: 'mcq',
          options: ['Python', 'JavaScript', 'Rust', 'Java'],
          correctAnswer: 'JavaScript',
          timeLimit: 20,
          points: 100
        },
        {
           id: 'ai-2',
          text: 'React 19 introduces a new compiler called React Forget.',
          type: 'boolean',
          options: ['True', 'False'],
          correctAnswer: 'True',
          timeLimit: 15,
          points: 50
        },
        {
          id: 'ai-3',
          text: 'What is the keyword to create a variable that can be reassigned in JavaScript?',
          type: 'short',
          correctAnswer: 'let',
          timeLimit: 20,
          points: 150
        }
      ];
      setQuestions([...questions, ...mockQuestions]);
      toast.success("AI generated 3 high-quality questions for you!");
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">Create New Quiz</h1>
          <p className="text-gray-400 text-lg">Build something amazing for your community</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={generateAIQuestions}
            className="flex items-center space-x-2 bg-indigo-600/30 border border-indigo-500/50 text-indigo-400 px-6 py-3 rounded-2xl font-bold hover:bg-indigo-600/40 transition-all"
          >
            <Sparkles size={20} />
            <span>AI Generate</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 bg-purple-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-600/20"
          >
            <Save size={20} />
            <span>Save Quiz</span>
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {/* Quiz Info */}
        <section className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem]">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Quiz Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Advanced JavaScript Challenge"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-xl font-bold focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Description (Optional)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this quiz about?"
                rows={2}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
              />
            </div>
          </div>
        </section>

        {/* Questions List */}
        <div className="space-y-6">
          <AnimatePresence>
            {questions.map((q, qIndex) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white/5 border border-white/10 p-8 rounded-[2rem] relative group"
              >
                <button
                  onClick={() => removeQuestion(q.id!)}
                  className="absolute top-6 right-6 p-2 text-gray-500 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={20} />
                </button>

                <div className="flex items-center space-x-3 mb-6">
                  <span className="bg-purple-600 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">
                    {qIndex + 1}
                  </span>
                  <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm text-gray-400 capitalize">
                    {q.type === 'mcq' ? 'Multiple Choice' : q.type === 'boolean' ? 'True/False' : 'Short Answer'}
                  </div>
                </div>

                <div className="space-y-6">
                  <input
                    type="text"
                    value={q.text}
                    onChange={(e) => updateQuestion(q.id!, { text: e.target.value })}
                    placeholder="Enter your question here..."
                    className="w-full bg-transparent border-b border-white/10 py-3 text-2xl font-bold focus:outline-none focus:border-purple-500 transition-colors"
                  />

                  {q.type === 'mcq' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      {q.options?.map((opt, optIndex) => (
                        <div key={optIndex} className="relative">
                          <input
                            type="text"
                            value={opt}
                            onChange={(e) => {
                              const newOptions = [...(q.options || [])];
                              newOptions[optIndex] = e.target.value;
                              updateQuestion(q.id!, { options: newOptions });
                            }}
                            placeholder={`Option ${optIndex + 1}`}
                            className={`w-full bg-white/5 border rounded-xl pl-12 pr-4 py-3 focus:outline-none transition-all ${
                              q.correctAnswer === opt && opt !== '' 
                                ? 'border-green-500 ring-1 ring-green-500' 
                                : 'border-white/10'
                            }`}
                          />
                          <button
                            onClick={() => updateQuestion(q.id!, { correctAnswer: opt })}
                            className={`absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                              q.correctAnswer === opt && opt !== ''
                                ? 'bg-green-500 border-green-400'
                                : 'border-white/20 hover:border-green-500'
                            }`}
                          >
                            {q.correctAnswer === opt && opt !== '' && <div className="w-2 h-2 bg-white rounded-full" />}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {q.type === 'boolean' && (
                    <div className="flex space-x-4">
                      {['True', 'False'].map((opt) => (
                        <button
                          key={opt}
                          onClick={() => updateQuestion(q.id!, { correctAnswer: opt })}
                          className={`flex-1 py-4 rounded-xl font-bold transition-all border-2 ${
                            q.correctAnswer === opt
                              ? 'bg-purple-600 border-purple-400 text-white'
                              : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {q.type === 'short' && (
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-500 mb-2 ml-1">Correct Answer</label>
                      <input
                        type="text"
                        value={q.correctAnswer}
                        onChange={(e) => updateQuestion(q.id!, { correctAnswer: e.target.value })}
                        placeholder="Type the exact answer..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 focus:outline-none focus:border-purple-500 transition-all font-bold"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/5">
                    <div className="flex items-center space-x-2">
                      <Timer size={18} className="text-gray-400" />
                      <select
                        value={q.timeLimit}
                        onChange={(e) => updateQuestion(q.id!, { timeLimit: parseInt(e.target.value) })}
                        className="bg-transparent text-sm focus:outline-none cursor-pointer hover:text-purple-400"
                      >
                        <option value={10}>10 Seconds</option>
                        <option value={20}>20 Seconds</option>
                        <option value={30}>30 Seconds</option>
                        <option value={60}>1 Minute</option>
                      </select>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Brain size={18} className="text-gray-400" />
                      <select
                        value={q.points}
                        onChange={(e) => updateQuestion(q.id!, { points: parseInt(e.target.value) })}
                        className="bg-transparent text-sm focus:outline-none cursor-pointer hover:text-purple-400"
                      >
                        <option value={50}>50 Points</option>
                        <option value={100}>100 Points</option>
                        <option value={200}>200 Points</option>
                      </select>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => addQuestion('mcq')}
              className="py-6 border-2 border-dashed border-white/10 rounded-3xl text-gray-400 hover:text-white hover:border-purple-500/50 transition-all flex flex-col items-center justify-center group"
            >
              <Plus size={24} className="mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm">Add MCQ</span>
            </button>
            <button
              onClick={() => addQuestion('boolean')}
              className="py-6 border-2 border-dashed border-white/10 rounded-3xl text-gray-400 hover:text-white hover:border-blue-500/50 transition-all flex flex-col items-center justify-center group"
            >
              <Plus size={24} className="mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm">Add True/False</span>
            </button>
            <button
              onClick={() => addQuestion('short')}
              className="py-6 border-2 border-dashed border-white/10 rounded-3xl text-gray-400 hover:text-white hover:border-pink-500/50 transition-all flex flex-col items-center justify-center group"
            >
              <Plus size={24} className="mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-sm">Add Short Answer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateQuiz;