import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '../api';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xp_reward: number;
  earned: boolean;
  earned_at?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35 } },
};

export default function Achievements() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getAchievements();
      setAchievements(data.achievements ?? data);
    } catch (err: any) {
      setError(err.message || 'Failed to load achievements');
    } finally {
      setLoading(false);
    }
  };

  const earnedCount = achievements.filter((a) => a.earned).length;
  const totalXp = achievements.filter((a) => a.earned).reduce((sum, a) => sum + a.xp_reward, 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <svg className="animate-spin h-8 w-8 text-accent mx-auto mb-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-muted">Loading achievements...</p>
        </div>
      </div>
    );
  }

  if (error && achievements.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-red-400 mb-4">{error}</p>
        <button
          onClick={loadAchievements}
          className="px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-200"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={cardVariants}>
        <h1 className="text-3xl font-bold text-white">Achievements</h1>
        <p className="text-muted mt-1">Collect badges and track your milestones</p>
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        variants={cardVariants}
        className="glass rounded-2xl border border-border p-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center">
            <span className="text-3xl font-bold text-accent-light">{earnedCount}</span>
            <p className="text-muted text-sm mt-1">of {achievements.length} Earned</p>
          </div>
          <div className="text-center">
            <span className="text-3xl font-bold text-amber-400">{totalXp}</span>
            <p className="text-muted text-sm mt-1">Total XP from Achievements</p>
          </div>
          <div className="text-center">
            <span className="text-3xl font-bold text-white">
              {achievements.length > 0 ? Math.round((earnedCount / achievements.length) * 100) : 0}%
            </span>
            <p className="text-muted text-sm mt-1">Completion Rate</p>
          </div>
        </div>

        {/* Overall progress bar */}
        <div className="w-full h-2.5 bg-surface rounded-full overflow-hidden mt-4">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${achievements.length > 0 ? (earnedCount / achievements.length) * 100 : 0}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </motion.div>

      {/* Error alert */}
      {error && (
        <motion.div
          variants={cardVariants}
          className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm"
        >
          {error}
          <button onClick={() => setError('')} className="ml-2 underline">Dismiss</button>
        </motion.div>
      )}

      {/* Achievements Grid */}
      {achievements.length === 0 ? (
        <motion.div variants={cardVariants} className="text-center py-16">
          <span className="text-4xl block mb-4">🏆</span>
          <p className="text-muted text-lg">No achievements available yet. Check back soon!</p>
        </motion.div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
        >
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.id}
              variants={cardVariants}
              whileHover={achievement.earned ? { scale: 1.02, y: -2 } : undefined}
              className={`rounded-2xl border p-5 transition-all duration-200 ${
                achievement.earned
                  ? 'glass border-accent/20'
                  : 'bg-surface-alt border-border opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`text-3xl ${
                    achievement.earned ? '' : 'grayscale'
                  }`}
                >
                  {achievement.icon || '🏅'}
                </span>
                <div className="flex-1 min-w-0">
                  <h3
                    className={`font-semibold text-lg ${
                      achievement.earned ? 'text-white' : 'text-muted'
                    }`}
                  >
                    {achievement.name}
                  </h3>
                  <p className="text-sm text-muted mt-1">{achievement.description}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      +{achievement.xp_reward} XP
                    </span>
                    {achievement.earned && achievement.earned_at && (
                      <span className="text-xs text-emerald-400">
                        ✅ Earned {new Date(achievement.earned_at).toLocaleDateString()}
                      </span>
                    )}
                    {!achievement.earned && (
                      <span className="text-xs text-muted">🔒 Not yet earned</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}