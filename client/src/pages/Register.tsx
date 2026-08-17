import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const languages = [
  { value: 'en', label: 'English' },
  { value: 'zh', label: 'Chinese' },
  { value: 'ko', label: 'Korean' },
  { value: 'ja', label: 'Japanese' },
];

interface FieldErrors {
  username?: string;
  email?: string;
  password?: string;
  native_language?: string;
  target_language?: string;
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nativeLanguage, setNativeLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('ja');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const validate = (): boolean => {
    const errors: FieldErrors = {};
    let valid = true;

    if (!username.trim()) {
      errors.username = 'Username is required';
      valid = false;
    } else if (username.trim().length < 2) {
      errors.username = 'Username must be at least 2 characters';
      valid = false;
    }

    if (!email.trim()) {
      errors.email = 'Email is required';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Invalid email format';
      valid = false;
    }

    if (!password) {
      errors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    if (!nativeLanguage) {
      errors.native_language = 'Please select your native language';
      valid = false;
    }

    if (!targetLanguage) {
      errors.target_language = 'Please select a target language';
      valid = false;
    }

    if (nativeLanguage === targetLanguage) {
      errors.target_language = 'Target language must differ from native language';
      valid = false;
    }

    setFieldErrors(errors);
    return valid;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validate()) return;

    setLoading(true);
    try {
      await register({
        username: username.trim(),
        email: email.trim(),
        password,
        native_language: nativeLanguage,
        target_language: targetLanguage,
      });
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="glass rounded-2xl p-8 border border-border">
          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold mb-4">
              <span className="text-3xl">🌐</span>
              <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                LinguaLearn
              </span>
            </Link>
            <h1 className="text-2xl font-bold text-white">Create your account</h1>
            <p className="text-muted mt-1">Start your language learning journey today</p>
          </div>

          {/* Error */}
          {error && (
            <motion.div
              className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm mb-6"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-muted mb-1.5">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (fieldErrors.username) setFieldErrors((prev) => ({ ...prev, username: undefined }));
                }}
                className={`w-full px-4 py-2.5 bg-surface border rounded-xl text-white placeholder-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                  fieldErrors.username ? 'border-red-500/50' : 'border-border'
                }`}
                placeholder="johndoe"
                autoComplete="username"
              />
              {fieldErrors.username && (
                <p className="text-red-400 text-xs mt-1">{fieldErrors.username}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-muted mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }}
                className={`w-full px-4 py-2.5 bg-surface border rounded-xl text-white placeholder-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                  fieldErrors.email ? 'border-red-500/50' : 'border-border'
                }`}
                placeholder="you@example.com"
                autoComplete="email"
              />
              {fieldErrors.email && (
                <p className="text-red-400 text-xs mt-1">{fieldErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-muted mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }}
                className={`w-full px-4 py-2.5 bg-surface border rounded-xl text-white placeholder-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                  fieldErrors.password ? 'border-red-500/50' : 'border-border'
                }`}
                placeholder="••••••••"
                autoComplete="new-password"
              />
              {fieldErrors.password && (
                <p className="text-red-400 text-xs mt-1">{fieldErrors.password}</p>
              )}
            </div>

            {/* Native Language */}
            <div>
              <label htmlFor="native_language" className="block text-sm font-medium text-muted mb-1.5">
                Native Language
              </label>
              <select
                id="native_language"
                value={nativeLanguage}
                onChange={(e) => {
                  setNativeLanguage(e.target.value);
                  if (fieldErrors.native_language) setFieldErrors((prev) => ({ ...prev, native_language: undefined }));
                }}
                className={`w-full px-4 py-2.5 bg-surface border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                  fieldErrors.native_language ? 'border-red-500/50' : 'border-border'
                }`}
              >
                {languages.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
              {fieldErrors.native_language && (
                <p className="text-red-400 text-xs mt-1">{fieldErrors.native_language}</p>
              )}
            </div>

            {/* Target Language */}
            <div>
              <label htmlFor="target_language" className="block text-sm font-medium text-muted mb-1.5">
                Target Language
              </label>
              <select
                id="target_language"
                value={targetLanguage}
                onChange={(e) => {
                  setTargetLanguage(e.target.value);
                  if (fieldErrors.target_language) setFieldErrors((prev) => ({ ...prev, target_language: undefined }));
                }}
                className={`w-full px-4 py-2.5 bg-surface border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all ${
                  fieldErrors.target_language ? 'border-red-500/50' : 'border-border'
                }`}
              >
                {languages.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
              {fieldErrors.target_language && (
                <p className="text-red-400 text-xs mt-1">{fieldErrors.target_language}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-accent hover:bg-accent-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 active:scale-[0.98]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating account...
                </span>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-muted text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-light hover:text-accent transition-colors font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}