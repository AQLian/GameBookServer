import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../api';

interface Lesson {
  id: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'listening' | 'speaking';
  completed: boolean;
  score?: number;
}

interface Course {
  id: string;
  title: string;
  description: string;
  language: string;
  level: string;
  image?: string;
  total_lessons: number;
  completed_lessons: number;
  lessons: Lesson[];
}

const typeIcons: Record<string, string> = {
  vocabulary: '📖',
  grammar: '📝',
  listening: '🎧',
  speaking: '🎤',
};

const typeColors: Record<string, string> = {
  vocabulary: 'border-blue-500/20 bg-blue-500/5',
  grammar: 'border-purple-500/20 bg-purple-500/5',
  listening: 'border-green-500/20 bg-green-500/5',
  speaking: 'border-rose-500/20 bg-rose-500/5',
};

const typeTextColors: Record<string, string> = {
  vocabulary: 'text-blue-400',
  grammar: 'text-purple-400',
  listening: 'text-green-400',
  speaking: 'text-rose-400',
};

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

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    loadCourse();
  }, [id]);

  const loadCourse = async () => {
    if (!id) return;
    setLoading(true);
    setError('');
    try {
      const data = await api.getCourse(id);
      setCourse(data.course ?? data);
    } catch (err: any) {
      setError(err.message || 'Failed to load course');
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = () => {
    if (!course || !course.total_lessons) return 0;
    return Math.round((course.completed_lessons / course.total_lessons) * 100);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <svg className="animate-spin h-8 w-8 text-accent mx-auto mb-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-muted">Loading course...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-red-400 mb-4">{error}</p>
        <button
          onClick={loadCourse}
          className="px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-200"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-center py-16">
        <p className="text-muted">Course not found.</p>
        <Link to="/courses" className="inline-block mt-4 px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-200">
          Back to Courses
        </Link>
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
      {/* Course Header */}
      <motion.div variants={itemVariants} className="glass rounded-2xl border border-border overflow-hidden">
        {course.image && (
          <div className="h-48 sm:h-64 overflow-hidden">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full border bg-accent/10 text-accent-light border-accent/20">
              {languageLabels[course.language] || course.language?.toUpperCase()}
            </span>
            <span
              className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                levelColors[course.level] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
              }`}
            >
              {course.level?.charAt(0).toUpperCase() + course.level?.slice(1)}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">{course.title}</h1>
          <p className="text-muted leading-relaxed mb-6">{course.description}</p>

          {/* Progress */}
          <div className="glass rounded-xl p-4 border border-border">
            <div className="flex justify-between text-sm text-muted mb-2">
              <span>Course Progress</span>
              <span className="text-accent-light font-medium">{progressPercent()}%</span>
            </div>
            <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-700"
                style={{ width: `${progressPercent()}%` }}
              />
            </div>
            <p className="text-xs text-muted mt-2">
              {course.completed_lessons} of {course.total_lessons} lessons completed
            </p>
          </div>
        </div>
      </motion.div>

      {/* Lessons */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-semibold text-white mb-4">Lessons</h2>

        {course.lessons.length === 0 ? (
          <div className="text-center py-12 glass rounded-xl border border-border">
            <span className="text-4xl block mb-3">📭</span>
            <p className="text-muted">No lessons available yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {course.lessons.map((lesson, index) => (
              <Link
                key={lesson.id}
                to={`/courses/${course.id}/lessons/${lesson.id}`}
                className={`block glass rounded-xl border p-4 transition-all duration-200 hover:border-accent/30 ${
                  lesson.completed ? 'border-emerald-500/20' : 'border-border'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Type Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl border shrink-0 ${
                      typeColors[lesson.type] || 'border-border bg-surface'
                    }`}
                  >
                    {typeIcons[lesson.type] || '📄'}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm text-muted">Lesson {index + 1}</span>
                      <span className={`text-xs font-medium capitalize ${
                        typeTextColors[lesson.type] || 'text-muted'
                      }`}>
                        {lesson.type}
                      </span>
                      {lesson.completed && (
                        <span className="text-xs text-emerald-400 font-medium">✓ Completed</span>
                      )}
                    </div>
                    <h3 className="font-medium text-white truncate">{lesson.title}</h3>
                    {lesson.score !== undefined && (
                      <p className="text-xs text-muted mt-0.5">Score: {lesson.score}%</p>
                    )}
                  </div>

                  {/* Arrow */}
                  <svg
                    className="w-5 h-5 text-muted shrink-0 group-hover:translate-x-0.5 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}