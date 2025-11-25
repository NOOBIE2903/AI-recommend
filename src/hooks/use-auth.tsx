'use client';

import { useUser } from '@/firebase';
import { User } from 'firebase/auth';

// This is a simplified hook that wraps the more complex one from the firebase provider.
// You can add more app-specific logic here if needed.

type AuthContextType = {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
};

// Add your admin UIDs here
const ADMIN_UIDS = ['ADMIN_USER_UID_1', 'ADMIN_USER_UID_2'];

export const useAuth = (): AuthContextType => {
  const { user, isUserLoading } = useUser();
  
  const isAdmin = user ? ADMIN_UIDS.includes(user.uid) : false;

  return { user, loading: isUserLoading, isAdmin };
};

// The AuthProvider is no longer needed here, as FirebaseClientProvider
// in the root layout now handles the core auth state.
// You can remove the AuthProvider export and its usage.
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // This component is now a pass-through, you can remove it from your layout.
  return <>{children}</>;
}
