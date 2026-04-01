import React from 'react';
import { Brain, Globe, MessageCircle, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black/40 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-purple-600 p-2 rounded-lg">
                <Brain className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                Assai Quiz
              </span>
            </div>
            <p className="text-gray-400 max-w-sm">
              The ultimate gamified learning platform. Create, share, and compete in interactive quizzes that make learning fun and engaging.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-purple-400">Home</a></li>
              <li><a href="/join" className="hover:text-purple-400">Play Quiz</a></li>
              <li><a href="/create" className="hover:text-purple-400">Create Quiz</a></li>
              <li><a href="/leaderboard" className="hover:text-purple-400">Leaderboard</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-purple-600 transition-all"><Globe size={20} className="text-white" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-purple-600 transition-all"><MessageCircle size={20} className="text-white" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-purple-600 transition-all"><Mail size={20} className="text-white" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;