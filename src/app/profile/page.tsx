'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { ProfileForm } from '@/components/profile/profile-form';
import { useUser } from '@/firebase';

export default function ProfilePage() {
  const { user, isUserLoading: loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container max-w-2xl mx-auto py-12">
        <h1 className="text-3xl font-bold font-headline mb-2">My Profile</h1>
        <p className="text-muted-foreground mb-8">Manage your account settings and preferences.</p>
        <ProfileForm />
    </div>
  );
}
