import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/auth';
import { useThemeStore } from './store/theme';
import Layout from './components/Layout';

const MePage = lazy(() => import('./pages/Me'));
const Me2Page = lazy(() => import('./pages/Me2'));
const BlogPage = lazy(() => import('./pages/Blog'));
const PostPage = lazy(() => import('./pages/Post'));
const EditorPage = lazy(() => import('./pages/Editor'));
const LoginPage = lazy(() => import('./pages/Login'));

export default function App() {
  const initAuth = useAuthStore((s) => s.init);
  const initTheme = useThemeStore((s) => s.init);

  useEffect(() => {
    initAuth();
    initTheme();
  }, [initAuth, initTheme]);

  return (
    <Suspense fallback={<div className="min-h-screen bg-background" aria-label="Loading page" />}>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/me" replace />} />
        <Route path="/me" element={<MePage />} />
        <Route path="/me2" element={<Me2Page />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="/editor" element={<EditorPage />} />
        <Route path="/editor/:id" element={<EditorPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>
    </Routes>
    </Suspense>
  );
}
