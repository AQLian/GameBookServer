import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../api';

interface Post {
  id: string;
  title: string;
  content: string;
  author: { id: string; username: string; avatar?: string };
  language?: string;
  likes: number;
  comments_count: number;
  liked_by_user?: boolean;
  created_at: string;
  comments?: Comment[];
}

interface Comment {
  id: string;
  content: string;
  author: { id: string; username: string; avatar?: string };
  created_at: string;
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

const languageLabels: Record<string, string> = {
  en: 'English',
  ja: 'Japanese',
  ko: 'Korean',
  zh: 'Chinese',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
};

export default function Community() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [submittingComment, setSubmittingComment] = useState<string | null>(null);

  // Create post modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', language: '' });
  const [creatingPost, setCreatingPost] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getPosts();
      setPosts(data.posts ?? data);
    } catch (err: any) {
      setError(err.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      await api.likePost(postId);
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, likes: p.liked_by_user ? p.likes - 1 : p.likes + 1, liked_by_user: !p.liked_by_user }
            : p
        )
      );
    } catch (err: any) {
      setError(err.message || 'Failed to like post');
    }
  };

  const handleAddComment = async (postId: string) => {
    const content = commentInputs[postId]?.trim();
    if (!content) return;
    setSubmittingComment(postId);
    try {
      const data = await api.addComment(postId, content);
      const newComment = data.comment ?? data;
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: [...(p.comments || []), newComment],
                comments_count: (p.comments_count || 0) + 1,
              }
            : p
        )
      );
      setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
    } catch (err: any) {
      setError(err.message || 'Failed to add comment');
    } finally {
      setSubmittingComment(null);
    }
  };

  const handleCreatePost = async () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return;
    setCreatingPost(true);
    try {
      const data = await api.createPost({
        title: newPost.title,
        content: newPost.content,
        language: newPost.language || undefined,
      });
      const created = data.post ?? data;
      setPosts((prev) => [created, ...prev]);
      setShowCreateModal(false);
      setNewPost({ title: '', content: '', language: '' });
    } catch (err: any) {
      setError(err.message || 'Failed to create post');
    } finally {
      setCreatingPost(false);
    }
  };

  const toggleExpand = (postId: string) => {
    setExpandedPost((prev) => (prev === postId ? null : postId));
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <svg className="animate-spin h-8 w-8 text-accent mx-auto mb-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-muted">Loading community posts...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Community</h1>
          <p className="text-muted mt-1">Connect with fellow language learners</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-200"
        >
          + Create Post
        </button>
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

      {/* Create Post Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="glass rounded-2xl border border-border p-6 w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-white mb-4">Create Post</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-muted mb-1">Title</label>
                  <input
                    type="text"
                    value={newPost.title}
                    onChange={(e) => setNewPost((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="What's on your mind?"
                    className="w-full px-4 py-2.5 bg-surface border border-border rounded-xl text-white placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-1">Content</label>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost((prev) => ({ ...prev, content: e.target.value }))}
                    placeholder="Share your learning experience..."
                    rows={4}
                    className="w-full px-4 py-2.5 bg-surface border border-border rounded-xl text-white placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors duration-200 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-1">Language (optional)</label>
                  <input
                    type="text"
                    value={newPost.language}
                    onChange={(e) => setNewPost((prev) => ({ ...prev, language: e.target.value }))}
                    placeholder="e.g. ja, ko, en"
                    className="w-full px-4 py-2.5 bg-surface border border-border rounded-xl text-white placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors duration-200"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2.5 bg-surface-alt hover:bg-surface text-white font-medium rounded-xl transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePost}
                  disabled={creatingPost || !newPost.title.trim() || !newPost.content.trim()}
                  className="flex-1 px-4 py-2.5 bg-accent hover:bg-accent-dark disabled:opacity-50 text-white font-medium rounded-xl transition-all duration-200"
                >
                  {creatingPost ? 'Posting...' : 'Post'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Posts List */}
      {posts.length === 0 ? (
        <motion.div variants={itemVariants} className="text-center py-16">
          <span className="text-4xl block mb-4">💬</span>
          <p className="text-muted text-lg">No posts yet. Be the first to share!</p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-4 px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-200"
          >
            Create Post
          </button>
        </motion.div>
      ) : (
        <motion.div className="space-y-4" variants={containerVariants}>
          {posts.map((post) => (
            <motion.div
              key={post.id}
              variants={itemVariants}
              layout
              className="glass rounded-2xl border border-border overflow-hidden"
            >
              {/* Post header */}
              <div
                className="p-5 cursor-pointer"
                onClick={() => toggleExpand(post.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent-light font-bold text-sm">
                      {post.author?.username?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div>
                      <p className="font-medium text-white">{post.author?.username || 'Unknown'}</p>
                      <p className="text-xs text-muted">{formatDate(post.created_at)}</p>
                    </div>
                  </div>
                  {post.language && (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-accent/10 text-accent-light border border-accent/20">
                      {languageLabels[post.language] || post.language.toUpperCase()}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{post.title}</h3>
                <p className={`text-muted text-sm ${expandedPost !== post.id ? 'line-clamp-2' : ''}`}>
                  {post.content}
                </p>

                {/* Actions row */}
                <div className="flex items-center gap-4 mt-4 pt-3 border-t border-border">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLike(post.id);
                    }}
                    className={`flex items-center gap-1.5 text-sm transition-colors duration-200 ${
                      post.liked_by_user ? 'text-accent-light' : 'text-muted hover:text-white'
                    }`}
                  >
                    <span>{post.liked_by_user ? '❤️' : '🤍'}</span>
                    <span>{post.likes || 0}</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(post.id);
                    }}
                    className="flex items-center gap-1.5 text-sm text-muted hover:text-white transition-colors duration-200"
                  >
                    <span>💬</span>
                    <span>{post.comments_count || 0}</span>
                  </button>
                </div>
              </div>

              {/* Expanded comments section */}
              <AnimatePresence>
                {expandedPost === post.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-border"
                  >
                    <div className="p-5 space-y-4">
                      {/* Existing comments */}
                      {post.comments && post.comments.length > 0 ? (
                        <div className="space-y-3">
                          {post.comments.map((comment) => (
                            <div key={comment.id} className="flex gap-3">
                              <div className="w-8 h-8 rounded-full bg-surface-alt flex items-center justify-center text-muted font-bold text-xs shrink-0">
                                {comment.author?.username?.charAt(0)?.toUpperCase() || '?'}
                              </div>
                              <div className="flex-1 bg-surface-alt rounded-xl p-3">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-sm font-medium text-white">
                                    {comment.author?.username || 'Unknown'}
                                  </span>
                                  <span className="text-xs text-muted">{formatDate(comment.created_at)}</span>
                                </div>
                                <p className="text-sm text-muted">{comment.content}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted text-center">No comments yet. Be the first!</p>
                      )}

                      {/* Comment input */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={commentInputs[post.id] || ''}
                          onChange={(e) =>
                            setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleAddComment(post.id);
                            }
                          }}
                          placeholder="Write a comment..."
                          className="flex-1 px-4 py-2.5 bg-surface border border-border rounded-xl text-white placeholder:text-muted/50 text-sm focus:outline-none focus:border-accent/50 transition-colors duration-200"
                        />
                        <button
                          onClick={() => handleAddComment(post.id)}
                          disabled={submittingComment === post.id || !commentInputs[post.id]?.trim()}
                          className="px-4 py-2.5 bg-accent hover:bg-accent-dark disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-all duration-200"
                        >
                          {submittingComment === post.id ? '...' : 'Send'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}