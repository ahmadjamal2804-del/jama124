
import { initializeApp, getApps, getApp as getClientApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { firebaseConfig } from './firebase-config';

// --- Client-side Firebase ---
// This is still needed for any client-side Firebase services you might add later (e.g., Auth UI)
const clientApp = !getApps().length ? initializeApp(firebaseConfig) : getClientApp();
export const db = getDatabase(clientApp);


// --- Server-side (Admin) Firebase ---
// The admin SDK initialization is removed to prevent server-side errors.
// All data fetching will be done from static placeholder data.
export const adminDb = null;
