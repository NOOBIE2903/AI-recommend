'use client';

import { doc } from 'firebase/firestore';
import { useDoc, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { Users } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Skeleton } from '../ui/skeleton';

type PresenceStatus = {
    status: 'online' | 'offline' | 'away';
    last_seen: any;
}

export const RealtimeUsersStatsCard = () => {
  const firestore = useFirestore();
  const { user } = useUser();

  const presenceRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'presence', user.uid);
  }, [user, firestore]);

  const { data: presenceStatus, isLoading } = useDoc<PresenceStatus>(presenceRef);

  const userCount = presenceStatus?.status === 'online' ? 1 : 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Active Users</CardTitle>
        <Users className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-8 w-1/2" />
        ) : (
          <div className="text-2xl font-bold font-headline">
            {userCount}
          </div>
        )}
        <p className="text-xs text-muted-foreground pt-1">
          {isLoading ? 'Loading...' : 'Users currently online'}
        </p>
      </CardContent>
    </Card>
  );
};
