'use client';

import { createContext, useContext, useEffect, useRef } from 'react';
import { useUser, useFirestore } from '@/firebase';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';

const PresenceContext = createContext<null>(null);

export const PresenceProvider = ({ children }: { children: React.ReactNode }) => {
  usePresence(); // This hook will be active for the entire app
  return (
    <PresenceContext.Provider value={null}>
      {children}
    </PresenceContext.Provider>
  );
};

export const usePresence = () => {
  const { user } = useUser();
  const firestore = useFirestore();
  const heartbeatIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!user || !firestore) {
      return;
    }

    const presenceRef = doc(firestore, 'presence', user.uid);

    const setOnline = () => {
      setDoc(presenceRef, {
        status: 'online',
        last_seen: serverTimestamp(),
      }, { merge: true });
    };

    const setOffline = () => {
      // Use 'merge: true' to avoid overwriting other fields if they exist.
      setDoc(presenceRef, { status: 'offline', last_seen: serverTimestamp() }, { merge: true });
    };

    const setAway = () => {
        setDoc(presenceRef, { status: 'away', last_seen: serverTimestamp() }, { merge: true });
    }

    // Set online status immediately
    setOnline();

    // Set up heartbeat to update 'last_seen' periodically
    heartbeatIntervalRef.current = setInterval(() => {
        if(document.visibilityState === 'visible') {
            setOnline();
        }
    }, 60 * 1000); // every 60 seconds

    // Listen for visibility changes
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        setAway();
      } else {
        setOnline();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Use onbeforeunload to catch tab/browser closures
    const handleBeforeUnload = () => {
        // This is a synchronous call but it's the best we can do.
        // It's not guaranteed to run, but it's the standard way.
        // Modern browsers may not allow the async call inside here.
        // We set it to offline directly.
        setOffline();
    };
    window.addEventListener('beforeunload', handleBeforeUnload);


    return () => {
      // Cleanup
      if (heartbeatIntervalRef.current) {
        clearInterval(heartbeatIntervalRef.current);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);

      // Attempt to set offline on unmount (e.g., logout)
      setOffline();
    };
  }, [user, firestore]);

  return null;
};
