'use client';

import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { User } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { useDoc } from '@/firebase/firestore/use-doc';
import { useMemo } from 'react';

// This is a simplified hook that wraps the more complex one from the firebase provider.
// You can add more app-specific logic here if needed.

type AuthContextType = {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
};

export const useAuth = (): AuthContextType => {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const adminRoleRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [user, firestore]);

  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRoleRef);

  const isAdmin = !!adminRole;
  // The loading is complete only when we are done checking for the user AND
  // we are done checking for the admin role (if a user is logged in).
  const loading = isUserLoading || (user && isAdminLoading);

  return { user, loading, isAdmin: !loading && isAdmin };
};

// The AuthProvider is no longer needed here, as FirebaseClientProvider
// in the root layout now handles the core auth state.
// You can remove the AuthProvider export and its usage.
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // This component is now a pass-through, you can remove it from your layout.
  return <>{children}</>;
};
