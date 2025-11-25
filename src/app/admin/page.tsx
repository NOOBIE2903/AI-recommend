'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2, ShieldAlert } from 'lucide-react';
import AnalyticsDashboard from '@/components/admin/analytics-dashboard';
import { useUser } from '@/firebase';

export default function AdminPage() {
  const { user, isUserLoading: loading } = useUser();
  const router = useRouter();

  // A simple isAdmin check. In a real app, you'd want something more robust
  // like checking a custom claim or a role in Firestore.
  const isAdmin = user && ['your-admin-uid@example.com'].includes(user.email || '');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex flex-col h-[calc(100vh-4rem)] items-center justify-center text-center p-4">
        <ShieldAlert className="h-16 w-16 text-destructive mb-4" />
        <h1 className="text-3xl font-bold font-headline text-destructive">Access Denied</h1>
        <p className="text-muted-foreground mt-2">You do not have permission to view this page.</p>
      </div>
    );
  }

  return <AnalyticsDashboard />;
}
