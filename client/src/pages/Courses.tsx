import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../api';

interface Course {
  id: string;
  title: string;
  description: string;
  language: string;
  level: string;
  image?: string;
  total_lessons: number;
  completed_lessons: number;
}

const languageFilters = [
  { value: '', label: 'All' },
  { value: 'ja', label: 'Japanese' },
  { value: 'ko', label: 'Korean' },
  { value: 'en', label: 'English' },
];

const levelFilters = [
  { value: '', label: 'All' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const levelColors: Record<string, string> = {
  beginner: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  intermediate: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  advanced: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const languageLabels: Record<string, string> = {
  en: 'English',
  ja: 'Japanese',
  ko: 'Korean',
  zh: 'Chinese',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [languageFilter, setLanguageFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');

  useEffect(() => {
    loadCourses();
  }, [languageFilter, levelFilter]);

  const loadCourses = async () => {
    setLoading(true);
    setError('');
    try {
      const params: { language?: string; level?: string } = {};
      if (languageFilter) params.language = languageFilter;
      if (levelFilter) params.level = levelFilter;
      const data = await api.getCourses(params);
      setCourses(data.courses ?? data);
    } catch (err: any) {
      setError(err.message || 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = (course: Course) => {
    if (!course.total_lessons) return 0;
    return Math.round((course.completed_lessons / course.total_lessons) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-white">Courses</h1>
        <p className="text-muted mt-1">Choose a course and start learning today</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        className="flex flex-wrap gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {/* Language filter */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted mr-1">Language:</span>
          {languageFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setLanguageFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                languageFilter === f.value
                  ? 'bg-accent text-white'
                  : 'bg-surface-alt text-muted hover:text-white hover:bg-surface-alt/80'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Level filter */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted mr-1">Level:</span>
          {levelFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setLevelFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                levelFilter === f.value
                  ? 'bg-accent text-white'
                  : 'bg-surface-alt text-muted hover:text-white hover:bg-surface-alt/80'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[40vh]">
          <div className="text-center">
            <svg className="animate-spin h-8 w-8 text-accent mx-auto mb-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <p className="text-muted">Loading courses...</p>
          </div>
        </div>
      ) : error ? (
        <div className="text-center py-16">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={loadCourses}
            className="px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-200"
          >
            Try Again
          </button>
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-16">
          <span className="text-4xl block mb-4">📭</span>
          <p className="text-muted text-lg">No courses found matching your filters.</p>
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {courses.map((course) => (
            <motion.div key={course.id} variants={cardVariants}>
              <Link
                to={`/courses/${course.id}`}
                className="block glass rounded-2xl border border-border overflow-hidden hover:border-accent/30 transition-all duration-200 group h-full"
              >
                {/* Image */}
                <div className="h-40 bg-surface-alt flex items-center justify-center overflow-hidden">
                  {course.image ? (
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <span className="text-5xl opacity-30">📖</span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full border bg-accent/10 text-accent-light border-accent/20">
                      {languageLabels[course.language] || course.language?.toUpperCase()}
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full border ${
                        levelColors[course.level] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                      }`}
                    >
                      {course.level?.charAt(0).toUpperCase() + course.level?.slice(1)}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-accent-light transition-colors duration-200">
                    {course.title}
                  </h3>
                  <p className="text-muted text-sm line-clamp-2 mb-4">
                    {course.description}
                  </p>

                  {/* Progress bar */}
                  {course.total_lessons > 0 && (
                    <div>
                      <div className="flex justify-between text-xs text-muted mb-1">
                        <span>{course.completed_lessons} / {course.total_lessons} lessons</span>
                        <span>{progressPercent(course)}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-all duration-500"
                          style={{ width: `${progressPercent(course)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}