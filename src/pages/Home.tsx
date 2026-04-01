import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Trophy, Users, Zap, ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: <Zap className="text-yellow-400" size={32} />,
      title: "Real-time Competition",
      description: "Compete with players worldwide in live quiz sessions."
    },
    {
      icon: <Users className="text-blue-400" size={32} />,
      title: "Group Learning",
      description: "Create private rooms for friends, family, or students."
    },
    {
      icon: <Trophy className="text-purple-400" size={32} />,
      title: "Climb the Leaderboard",
      description: "Earn XP, badges, and show off your knowledge skills."
    }
  ];

  return (
    <div className="relative">
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 text-center lg:text-left"
            >
              <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                Learn. Play. <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Compete.</span>
              </h1>
              <p className="text-xl text-gray-300 mb-10 max-w-xl mx-auto lg:mx-0">
                Join millions of learners worldwide on Assai Quiz. The most engaging way to master any subject through interactive gameplay.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/join"
                  className="group bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center transition-all shadow-xl shadow-purple-600/30 hover:scale-105"
                >
                  <Play className="mr-2 fill-current" size={20} />
                  Start Playing
                </Link>
                <Link
                  to="/create"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg flex items-center transition-all hover:scale-105"
                >
                  Create Your Own
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/c0d2966b-d142-4708-a16c-bb6121d6ef04/hero-banner-4d82dbb3-1775015361562.webp" 
                  alt="Assai Quiz Gameplay" 
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose Assai Quiz?</h2>
            <p className="text-gray-400 text-lg">Experience learning like never before with our gamified features.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10"
              >
                <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;