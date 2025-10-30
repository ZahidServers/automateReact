// components/ProtectedRoute.tsx
import { useContext, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/router';
import AuthContext from '../src/context/AuthContext';

interface Props { children: ReactNode; }

const publicPages = ['/login', '/register', '/index', '/']; // allow root too

export default function ProtectedRoute({ children }: Props) {
  const { user, loading } = useContext(AuthContext);
  const router = useRouter();
  const path = typeof window !== 'undefined' ? window.location.pathname : '';

  useEffect(() => {
    // Wait until initial auth check finishes
    if (loading) return;

    const isPublic = publicPages.includes(path);
    if (!user && !isPublic) {
      // redirect only if trying to access a protected page
      router.replace('/login');
    }
    // If user is logged in and is on login/register, optionally redirect to dashboard
    if (user && (path === '/login' || path === '/register')) {
      router.replace('/dashboard');
    }
  }, [user, loading, path, router]);

  // While loading, don't render children or redirect
  if (loading) return <div className="text-center mt-20">Checking authentication…</div>;

  // If not logged in and page is protected, show nothing while redirect occurs
  if (!user && !publicPages.includes(path)) return null;

  return <>{children}</>;
}
