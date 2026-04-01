import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Award, Settings, History, PlayCircle, BarChart3, ChevronRight, Zap, TrendingUp, Users, Target } from 'lucide-react';
import { useQuizStore } from '../store/useQuizStore';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { currentUser, quizzes } = useQuizStore();
  const userQuizzes = quizzes.filter(q => q.creatorId === currentUser?.id);

  const stats = [
    { label: 'Quizzes Played', value: '42', icon: <History className="text-blue-400" />, trend: '+12% this week' },
    { label: 'Total XP', value: '12,500', icon: <Zap className="text-yellow-400" />, trend: 'Top 5% of players' },
    { label: 'Avg. Accuracy', value: '88%', icon: <Target className="text-green-400" />, trend: 'Improving 🔥' },
    { label: 'Badges', value: '7/20', icon: <Award className="text-purple-400" />, trend: 'Next: Speed Demon' },
  ];

  const activityData = [
    { day: 'Mon', count: 4 },
    { day: 'Tue', count: 7 },
    { day: 'Wed', count: 5 },
    { day: 'Thu', count: 9 },
    { day: 'Fri', count: 12 },
    { day: 'Sat', count: 8 },
    { day: 'Sun', count: 10 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Profile */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 text-center"
          >
            <div className="relative inline-block mb-4">
              <img 
                src={currentUser?.avatar || "https://i.pravatar.cc/150?img=12"} 
                alt="Avatar" 
                className="w-24 h-24 rounded-[2rem] border-4 border-purple-500 shadow-lg shadow-purple-500/20"
              />
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-[#0f0720]" />
            </div>
            <h2 className="text-2xl font-bold">{currentUser?.name}</h2>
            <p className="text-gray-400 mb-6">{currentUser?.email}</p>
            
            <div className="flex justify-center space-x-2 mb-8">
              <div className="bg-purple-600/20 px-3 py-1 rounded-full text-xs font-bold text-purple-400 border border-purple-600/30">
                Lvl 14
              </div>
              <div className="bg-blue-600/20 px-3 py-1 rounded-full text-xs font-bold text-blue-400 border border-blue-600/30">
                PRO
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <button className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                <Settings size={20} className="text-gray-400" />
                <span className="font-medium">Settings</span>
              </button>
              <button className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                <Users size={20} />
                <span className="font-medium">Sign Out</span>
              </button>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.1 }}
             className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <Award className="mr-2 text-yellow-500" size={20} />
              Recent Badges
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="group relative">
                  <div className="bg-white/5 aspect-square rounded-2xl flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10">
                    <img src={`https://storage.googleapis.com/dala-prod-public-storage/generated-images/c0d2966b-d142-4708-a16c-bb6121d6ef04/badges-bf8a29e5-1775015361357.webp`} alt="badge" className="w-10 h-10 object-contain" />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 text-sm text-gray-500 hover:text-white transition-colors">View all 20 badges</button>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[2rem] hover:border-white/20 transition-all group"
              >
                <div className="bg-white/5 w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600/20 transition-colors">
                  {stat.icon}
                </div>
                <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">{stat.label}</p>
                <p className="text-3xl font-black mb-1">{stat.value}</p>
                <p className="text-xs text-purple-400 font-bold">{stat.trend}</p>
              </motion.div>
            ))}
          </div>

          {/* Activity Chart (Mock) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold flex items-center">
                <TrendingUp className="mr-3 text-green-500" size={28} />
                Activity Weekly
              </h3>
              <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm focus:outline-none">
                <option>Last 7 Days</option>
                <option>Last Month</option>
              </select>
            </div>
            
            <div className="flex items-end justify-between h-40 gap-2">
              {activityData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.count / 15) * 100}%` }}
                    className="w-full bg-gradient-to-t from-purple-600 to-blue-500 rounded-t-lg group-hover:from-purple-500 group-hover:to-blue-400 transition-all"
                  />
                  <span className="text-xs text-gray-500 mt-2">{d.day}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* My Quizzes */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold flex items-center">
                  <PlayCircle className="mr-3 text-purple-500" size={28} />
                  My Quizzes
                </h3>
                <Link to="/create" className="text-purple-400 hover:text-purple-300 font-bold flex items-center text-sm">
                  Create New <ChevronRight size={18} />
                </Link>
              </div>

              <div className="space-y-4">
                {userQuizzes.length > 0 ? (
                  userQuizzes.slice(0, 3).map(quiz => (
                    <div key={quiz.id} className="bg-white/5 border border-white/10 p-4 rounded-2xl hover:border-purple-500/50 transition-all flex items-center justify-between">
                      <div className="truncate pr-4">
                        <h4 className="font-bold text-lg truncate">{quiz.title}</h4>
                        <p className="text-gray-500 text-xs">Code: {quiz.code} • {quiz.questions.length} questions</p>
                      </div>
                      <div className="flex space-x-2 shrink-0">
                        <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10"><Settings size={16} /></button>
                        <button className="p-2 bg-purple-600 rounded-lg hover:bg-purple-700 text-white"><PlayCircle size={16} /></button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-gray-500">
                    <p className="mb-4">No quizzes created yet.</p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Performance Insights */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8"
            >
              <h3 className="text-2xl font-bold mb-8 flex items-center">
                <BarChart3 className="mr-3 text-blue-500" size={28} />
                Insights
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Science & Tech Mastery</span>
                    <span className="text-white font-bold">92%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[92%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">History & Arts</span>
                    <span className="text-white font-bold">64%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 w-[64%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Geography</span>
                    <span className="text-white font-bold">78%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[78%]" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;