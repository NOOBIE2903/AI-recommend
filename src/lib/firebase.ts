import { initializeFirebase } from '@/firebase';

// This file is now simplified to just re-export the initialized services.
// The actual initialization logic is in src/firebase/index.ts.
const { app, auth, db } = initializeFirebase();

export { app, auth, db };
