import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const quickActions = [
  { path: '/courses', label: 'Browse Courses', icon: '📚', description: 'Explore new lessons' },
  { path: '/community', label: 'Community', icon: '💬', description: 'Connect with learners' },
  { path: '/progress', label: 'View Progress', icon: '📈', description: 'Track your growth' },
  { path: '/achievements', label: 'Achievements', icon: '🏆', description: 'See your badges' },
];

const statCards = [
  { key: 'total_xp', label: 'Total XP', icon: '⭐', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  { key: 'streak_days', label: 'Day Streak', icon: '🔥', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
  { key: 'lessons_completed', label: 'Lessons Done', icon: '✅', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  { key: 'exercises_done', label: 'Exercises', icon: '✍️', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Dashboard() {
  const { user, stats, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <svg className="animate-spin h-8 w-8 text-accent mx-auto mb-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-muted">Loading your dashboard...</p>
        </div>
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
      {/* Welcome */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold text-white">
          Welcome back, <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">{user?.username}</span>!
        </h1>
        <p className="text-muted mt-1 text-lg">
          Keep up the great work on your {user?.target_language?.toUpperCase()} learning journey.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={containerVariants}
      >
        {statCards.map((stat) => {
          const value = stats?.[stat.key as keyof typeof stats];
          return (
            <motion.div
              key={stat.key}
              variants={itemVariants}
              className={`${stat.bg} ${stat.border} border rounded-xl p-5`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{stat.icon}</span>
                <span className={`text-2xl font-bold ${stat.color}`}>
                  {value ?? '—'}
                </span>
              </div>
              <p className="text-muted text-sm">{stat.label}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.path}
              to={action.path}
              className="glass rounded-xl p-5 border border-border hover:border-accent/30 transition-all duration-200 group"
            >
              <span className="text-2xl block mb-3 group-hover:scale-110 transition-transform duration-200">
                {action.icon}
              </span>
              <h3 className="font-semibold text-white mb-1">{action.label}</h3>
              <p className="text-muted text-sm">{action.description}</p>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Language Info */}
      <motion.div variants={itemVariants} className="glass rounded-xl p-6 border border-border">
        <h2 className="text-lg font-semibold text-white mb-3">Language Settings</h2>
        <div className="flex flex-wrap gap-6 text-sm">
          <div>
            <span className="text-muted">Native Language: </span>
            <span className="text-white font-medium">{user?.native_language?.toUpperCase()}</span>
          </div>
          <div>
            <span className="text-muted">Target Language: </span>
            <span className="text-accent-light font-medium">{user?.target_language?.toUpperCase()}</span>
          </div>
          <div>
            <span className="text-muted">Level: </span>
            <span className="text-white font-medium">{user?.level || 'Beginner'}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}