import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../store/useQuizStore';
import { toast } from 'sonner';
import { PlayCircle, Keyboard } from 'lucide-react';

const JoinQuiz = () => {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const joinGame = useQuizStore((state) => state.joinGame);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !name) {
      toast.error('Please enter both game code and your name');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const success = joinGame(code, name);
      if (success) {
        toast.success('Joined successfully!');
        navigate('/play');
      } else {
        toast.error('Invalid Game Code.');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem]"
      >
        <div className="text-center mb-8">
          <div className="bg-purple-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <PlayCircle className="text-white" size={40} />
          </div>
          <h1 className="text-3xl font-bold mb-2">Join a Game</h1>
        </div>

        <form onSubmit={handleJoin} className="space-y-6">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Game Code (e.g. 123456)"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all font-mono tracking-widest"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-purple-600 text-white font-bold py-4 rounded-2xl transition-all"
          >
            {isLoading ? 'Joining...' : 'Join Game'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default JoinQuiz;