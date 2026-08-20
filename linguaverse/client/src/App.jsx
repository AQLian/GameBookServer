import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './store/AuthContext.jsx';
import Landing from './pages/Landing.jsx';
import AuthPage from './pages/Auth.jsx';
import AppShell from './components/layout/AppShell.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Courses from './pages/Courses.jsx';
import CourseDetail from './pages/CourseDetail.jsx';
import LessonRunner from './pages/LessonRunner.jsx';
import Practice from './pages/Practice.jsx';
import ModuleRunner from './pages/ModuleRunner.jsx';
import PathPage from './pages/PathPage.jsx';
import Community from './pages/Community.jsx';
import Achievements from './pages/Achievements.jsx';

function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-paper" />;
  if (!user) return <Navigate to="/auth" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/app" element={<RequireAuth><AppShell /></RequireAuth>}>
        <Route index element={<Dashboard />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:id" element={<CourseDetail />} />
        <Route path="lesson/:id" element={<LessonRunner />} />
        <Route path="practice" element={<Practice />} />
        <Route path="practice/:module" element={<ModuleRunner />} />
        <Route path="path" element={<PathPage />} />
        <Route path="community" element={<Community />} />
        <Route path="achievements" element={<Achievements />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
