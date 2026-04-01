import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, Flame, Crown } from 'lucide-react';

const Leaderboard = () => {
  const topPlayers = [
    { id: 1, name: 'Alex Thompson', score: 12500, xp: 4500, rank: 1, avatar: 'https://i.pravatar.cc/100?img=11' },
    { id: 2, name: 'Sarah Chen', score: 11200, xp: 4200, rank: 2, avatar: 'https://i.pravatar.cc/100?img=22' },
    { id: 3, name: 'Mike Ross', score: 10800, xp: 3900, rank: 3, avatar: 'https://i.pravatar.cc/100?img=33' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black mb-4">Hall of Fame</h1>
      </div>

      <div className="flex flex-col md:flex-row items-end justify-center gap-6 mb-16">
        {topPlayers.map((player, i) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className={`bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] text-center flex-1 w-full ${i === 0 ? 'md:mb-12 border-yellow-500/50' : ''}`}
          >
            <img src={player.avatar} alt="" className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white/20" />
            <h3 className="font-bold text-xl mb-1">{player.name}</h3>
            <p className="text-purple-400 font-bold text-2xl mb-2">{player.score.toLocaleString()} pts</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;