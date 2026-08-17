const API_BASE = '/api';

async function request(path: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  // Auth
  register: (data: { username: string; email: string; password: string; native_language?: string; target_language?: string }) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data: { email: string; password: string }) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => request('/auth/me'),
  updateProfile: (data: any) => request('/auth/profile', { method: 'PUT', body: JSON.stringify(data) }),

  // Courses
  getCourses: (params?: { language?: string; level?: string }) => {
    const query = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return request(`/courses${query}`);
  },
  getCourse: (id: string) => request(`/courses/${id}`),
  getLesson: (courseId: string, lessonId: string) => request(`/courses/${courseId}/lessons/${lessonId}`),

  // Progress
  completeLesson: (lessonId: string, score: number) =>
    request(`/progress/lessons/${lessonId}/complete`, { method: 'POST', body: JSON.stringify({ score }) }),
  getStats: () => request('/progress/stats'),
  getLearningPaths: () => request('/progress/learning-paths'),
  generatePaths: () => request('/progress/learning-paths/generate', { method: 'POST' }),

  // Community
  getPosts: (params?: { language?: string; page?: number }) => {
    const query = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return request(`/community/posts${query}`);
  },
  getPost: (id: string) => request(`/community/posts/${id}`),
  createPost: (data: { title: string; content: string; language?: string }) =>
    request('/community/posts', { method: 'POST', body: JSON.stringify(data) }),
  addComment: (postId: string, content: string) =>
    request(`/community/posts/${postId}/comments`, { method: 'POST', body: JSON.stringify({ content }) }),
  likePost: (postId: string) =>
    request(`/community/posts/${postId}/like`, { method: 'POST' }),

  // Achievements
  getAchievements: () => request('/achievements'),
};