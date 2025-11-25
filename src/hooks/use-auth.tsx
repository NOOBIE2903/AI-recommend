'use client';

import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { User } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { useDoc } from '@/firebase/firestore/use-doc';
import { useMemo } from 'react';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
};

export const useAuth = (): AuthContextType => {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const adminRoleRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [user, firestore]);

  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRoleRef);

  const loading = isUserLoading || (!!user && isAdminLoading);

  const isAdmin = !loading && !!adminRole;
  // console.log("adminRole =>", adminRole);
  // console.log("isAdmin =>", isAdmin);
  // console.log("loading =>", loading);
  
  return { user, loading, isAdmin };
};
