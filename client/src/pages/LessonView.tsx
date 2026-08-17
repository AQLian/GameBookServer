import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../api';

interface Exercise {
  id: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
}

interface Lesson {
  id: string;
  course_id: string;
  title: string;
  type: string;
  exercises: Exercise[];
}

interface AnswerRecord {
  exercise_id: string;
  selected: number;
  correct: boolean;
}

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

const typeBadgeColors: Record<string, string> = {
  vocabulary: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  grammar: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  listening: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  reading: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  speaking: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
};

export default function LessonView() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!courseId || !lessonId) return;
    loadLesson();
  }, [courseId, lessonId]);

  const loadLesson = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getLesson(courseId!, lessonId!);
      setLesson(data.lesson ?? data);
    } catch (err: any) {
      setError(err.message || 'Failed to load lesson');
    } finally {
      setLoading(false);
    }
  };

  const currentExercise = lesson?.exercises[currentIndex];
  const totalExercises = lesson?.exercises.length ?? 0;
  const correctCount = answers.filter((a) => a.correct).length;

  const handleSelectOption = (index: number) => {
    if (showFeedback || completed) return;
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || !currentExercise) return;
    const correct = selectedOption === currentExercise.correct_index;
    setAnswers((prev) => [
      ...prev,
      { exercise_id: currentExercise.id, selected: selectedOption, correct },
    ]);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentIndex < totalExercises - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setCompleted(true);
    }
  };

  const handleComplete = async () => {
    if (!lessonId) return;
    setSubmitting(true);
    try {
      await api.completeLesson(lessonId, correctCount);
      setSuccessMessage('Lesson completed successfully! 🎉');
    } catch (err: any) {
      setError(err.message || 'Failed to complete lesson');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <svg className="animate-spin h-8 w-8 text-accent mx-auto mb-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-muted">Loading lesson...</p>
        </div>
      </div>
    );
  }

  if (error && !lesson) {
    return (
      <div className="text-center py-16">
        <p className="text-red-400 mb-4">{error}</p>
        <button
          onClick={loadLesson}
          className="px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-200"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="text-center py-16">
        <span className="text-4xl block mb-4">📭</span>
        <p className="text-muted text-lg">Lesson not found.</p>
      </div>
    );
  }

  if (completed) {
    const percentage = totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 0;
    return (
      <motion.div
        className="max-w-2xl mx-auto space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="glass rounded-2xl border border-border p-8 text-center">
          <span className="text-6xl block mb-4">
            {percentage === 100 ? '🏆' : percentage >= 70 ? '🎉' : percentage >= 50 ? '👍' : '💪'}
          </span>
          <h2 className="text-2xl font-bold text-white mb-2">Lesson Complete!</h2>
          <p className="text-muted mb-6">
            You scored {correctCount} out of {totalExercises} ({percentage}%)
          </p>

          <div className="w-full h-3 bg-surface rounded-full overflow-hidden mb-8">
            <motion.div
              className="h-full bg-accent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>

          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {answers.map((a, i) => (
              <span
                key={i}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  a.correct
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}
              >
                {i + 1}
              </span>
            ))}
          </div>

          {successMessage ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 mb-4"
            >
              {successMessage}
            </motion.div>
          ) : (
            <button
              onClick={handleComplete}
              disabled={submitting}
              className="px-8 py-3 bg-accent hover:bg-accent-dark disabled:opacity-50 text-white font-semibold rounded-xl transition-all duration-200"
            >
              {submitting ? 'Submitting...' : 'Complete Lesson'}
            </button>
          )}

          <button
            onClick={() => navigate(`/courses/${courseId}`)}
            className="block mx-auto mt-4 text-sm text-muted hover:text-white transition-colors duration-200"
          >
            ← Back to Course
          </button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="max-w-3xl mx-auto space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate(`/courses/${courseId}`)}
            className="text-sm text-muted hover:text-white transition-colors duration-200 mb-2 block"
          >
            ← Back to Course
          </button>
          <h1 className="text-2xl font-bold text-white">{lesson.title}</h1>
        </div>
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full border ${
            typeBadgeColors[lesson.type] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
          }`}
        >
          {lesson.type?.charAt(0).toUpperCase() + lesson.type?.slice(1)}
        </span>
      </motion.div>

      {/* Progress bar */}
      <motion.div variants={itemVariants}>
        <div className="flex justify-between text-sm text-muted mb-2">
          <span>
            Question {currentIndex + 1} of {totalExercises}
          </span>
          <span>
            {correctCount} correct
          </span>
        </div>
        <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / totalExercises) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </motion.div>

      {/* Exercise */}
      {currentExercise && (
        <motion.div
          key={currentExercise.id}
          variants={itemVariants}
          className="glass rounded-2xl border border-border p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">{currentExercise.question}</h3>

          <div className="space-y-3">
            {currentExercise.options.map((option, idx) => {
              let optionStyle = 'border-border hover:border-accent/30 hover:bg-surface-alt/50';
              if (showFeedback) {
                if (idx === currentExercise.correct_index) {
                  optionStyle = 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400';
                } else if (idx === selectedOption) {
                  optionStyle = 'border-red-500/50 bg-red-500/10 text-red-400';
                } else {
                  optionStyle = 'border-border opacity-50';
                }
              } else if (selectedOption === idx) {
                optionStyle = 'border-accent bg-accent/10';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${optionStyle}`}
                  disabled={showFeedback}
                >
                  <span className="text-white">
                    <span className="text-muted mr-2">{String.fromCharCode(65 + idx)}.</span>
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-6 p-4 rounded-xl border ${
                answers[answers.length - 1]?.correct
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                  : 'bg-red-500/10 border-red-500/20 text-red-400'
              }`}
            >
              <p className="font-semibold mb-1">
                {answers[answers.length - 1]?.correct ? '✅ Correct!' : '❌ Incorrect'}
              </p>
              <p className="text-sm opacity-90">{currentExercise.explanation}</p>
            </motion.div>
          )}

          {/* Action buttons */}
          <div className="mt-6 flex gap-3">
            {!showFeedback ? (
              <button
                onClick={handleCheckAnswer}
                disabled={selectedOption === null}
                className="px-6 py-2.5 bg-accent hover:bg-accent-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-all duration-200"
              >
                Check Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-200"
              >
                {currentIndex < totalExercises - 1 ? 'Next Question →' : 'See Results'}
              </button>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}