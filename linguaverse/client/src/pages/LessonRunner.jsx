import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { VocabRunner, GrammarRunner, ListeningRunner, SpeakingRunner } from '../components/study/runners.jsx';

export default function LessonRunner() {
  const { id } = useParams();
  const nav = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api(`/lessons/${id}`, { token: localStorage.getItem('lv_token') })
      .then(setData)
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) return <div className="p-8 text-center text-ink-soft">{error}</div>;
  if (!data) return <div className="p-8"><div className="animate-pulse h-96 rounded-3xl bg-cream max-w-2xl mx-auto" /></div>;

  const { lesson, course, items } = data;
  const exit = () => nav(`/app/courses/${course.id}`);
  const common = {
    lang: course.lang,
    level: course.level,
    lessonId: lesson.id,
    title: `${course.title} · ${lesson.title}`,
    onExit: exit,
  };

  switch (lesson.type) {
    case 'vocabulary':
      return <div className="p-5 lg:p-8 max-w-2xl mx-auto"><VocabRunner {...common} initialItems={items} /></div>;
    case 'grammar':
      return <div className="p-5 lg:p-8 max-w-2xl mx-auto"><GrammarRunner {...common} initialItems={items} /></div>;
    case 'listening':
      return <div className="p-5 lg:p-8 max-w-2xl mx-auto"><ListeningRunner {...common} initialItems={items} /></div>;
    case 'speaking':
      return <div className="p-5 lg:p-8 max-w-2xl mx-auto"><SpeakingRunner {...common} initialItems={items} /></div>;
    default:
      return <div className="p-8 text-center text-ink-soft">未知课节类型</div>;
  }
}
