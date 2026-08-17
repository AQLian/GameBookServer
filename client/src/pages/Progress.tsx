import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../api';

interface Stats {
  total_xp: number;
  streak_days: number;
  lessons_completed: number;
  exercises_done: number;
  courses?: CourseProgress[];
  recent_lessons?: RecentLesson[];
}

interface CourseProgress {
  id: string;
  title: string;
  language: string;
  total_lessons: number;
  completed_lessons: number;
}

interface RecentLesson {
  id: string;
  course_id: string;
  course_title: string;
  title: string;
  score: number;
  completed_at: string;
}

interface LearningPath {
  id: string;
  title: string;
  description: string;
  language: string;
  courses: { id: string; title: string }[];
}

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
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Progress() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [generatingPaths, setGeneratingPaths] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsData, pathsData] = await Promise.all([
        api.getStats(),
        api.getLearningPaths().catch(() => []),
      ]);
      setStats(statsData.stats ?? statsData);
      setLearningPaths(pathsData.paths ?? pathsData ?? []);
    } catch (err: any) {
      setError(err.message || 'Failed to load progress data');
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePaths = async () => {
    setGeneratingPaths(true);
    try {
      const data = await api.generatePaths();
      setLearningPaths(data.paths ?? data ?? []);
    } catch (err: any) {
      setError(err.message || 'Failed to generate learning paths');
    } finally {
      setGeneratingPaths(false);
    }
  };

  const progressPercent = (completed: number, total: number) => {
    if (!total) return 0;
    return Math.round((completed / total) * 100);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <svg className="animate-spin h-8 w-8 text-accent mx-auto mb-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-muted">Loading progress...</p>
        </div>
      </div>
    );
  }

  if (error && !stats) {
    return (
      <div className="text-center py-16">
        <p className="text-red-400 mb-4">{error}</p>
        <button
          onClick={loadData}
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
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold text-white">Your Progress</h1>
        <p className="text-muted mt-1">Track your learning journey</p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        variants={containerVariants}
      >
        {statCards.map((stat) => {
          const value = stats?.[stat.key as keyof Stats] as number | undefined;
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

      {/* Error alert */}
      {error && (
        <motion.div
          variants={itemVariants}
          className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm"
        >
          {error}
          <button onClick={() => setError('')} className="ml-2 underline">Dismiss</button>
        </motion.div>
      )}

      {/* Course Progress */}
      {stats?.courses && stats.courses.length > 0 && (
        <motion.div variants={itemVariants} className="glass rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Course Progress</h2>
          <div className="space-y-4">
            {stats.courses.map((course) => {
              const pct = progressPercent(course.completed_lessons, course.total_lessons);
              return (
                <Link
                  key={course.id}
                  to={`/courses/${course.id}`}
                  className="block p-4 rounded-xl bg-surface-alt border border-border hover:border-accent/30 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-white">{course.title}</h3>
                      <span className="text-xs text-muted">{course.language?.toUpperCase()}</span>
                    </div>
                    <span className="text-sm text-muted">{course.completed_lessons}/{course.total_lessons}</span>
                  </div>
                  <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-accent rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Recently Completed Lessons */}
      {stats?.recent_lessons && stats.recent_lessons.length > 0 && (
        <motion.div variants={itemVariants} className="glass rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Recently Completed</h2>
          <div className="space-y-3">
            {stats.recent_lessons.map((lesson) => (
              <Link
                key={lesson.id}
                to={`/courses/${lesson.course_id}/${lesson.id}`}
                className="flex items-center justify-between p-4 rounded-xl bg-surface-alt border border-border hover:border-accent/30 transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 text-lg">✅</span>
                  <div>
                    <p className="font-medium text-white">{lesson.title}</p>
                    <p className="text-xs text-muted">{lesson.course_title}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-accent-light">{lesson.score} pts</span>
                  <p className="text-xs text-muted">
                    {new Date(lesson.completed_at).toLocaleDateString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      {/* Empty state for courses */}
      {(!stats?.courses || stats.courses.length === 0) && (!stats?.recent_lessons || stats.recent_lessons.length === 0) && (
        <motion.div variants={itemVariants} className="text-center py-12">
          <span className="text-4xl block mb-4">📈</span>
          <p className="text-muted text-lg">No progress data yet. Start learning to see your progress!</p>
          <Link
            to="/courses"
            className="inline-block mt-4 px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-200"
          >
            Browse Courses
          </Link>
        </motion.div>
      )}

      {/* Learning Paths */}
      <motion.div variants={itemVariants} className="glass rounded-2xl border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Learning Paths</h2>
          <button
            onClick={handleGeneratePaths}
            disabled={generatingPaths}
            className="px-4 py-2 bg-accent hover:bg-accent-dark disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-all duration-200"
          >
            {generatingPaths ? 'Generating...' : 'Generate New Path'}
          </button>
        </div>

        {learningPaths.length === 0 ? (
          <div className="text-center py-8">
            <span className="text-3xl block mb-3">🗺️</span>
            <p className="text-muted">No learning paths yet. Generate one to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {learningPaths.map((path) => (
              <motion.div
                key={path.id}
                whileHover={{ scale: 1.01 }}
                className="p-5 rounded-xl bg-surface-alt border border-border hover:border-accent/30 transition-all duration-200"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-accent/10 text-accent-light border border-accent/20">
                    {path.language?.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-semibold text-white mb-1">{path.title}</h3>
                <p className="text-sm text-muted mb-3">{path.description}</p>
                {path.courses && path.courses.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {path.courses.map((c) => (
                      <Link
                        key={c.id}
                        to={`/courses/${c.id}`}
                        className="text-xs px-2 py-1 rounded-lg bg-surface text-muted hover:text-accent-light transition-colors duration-200"
                      >
                        {c.title}
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}