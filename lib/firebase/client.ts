import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth } from "firebase/auth";

function missingEnvError(name: string): Error {
  return new Error(
    `Missing env var ${name}. Add it to .env.local (or .env) and restart "npm run dev".`,
  );
}

export function isFirebaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  );
}

export function getFirebaseApp(): FirebaseApp {
  if (getApps().length) return getApps()[0]!;

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;

  if (!apiKey) throw missingEnvError("NEXT_PUBLIC_FIREBASE_API_KEY");
  if (!authDomain) throw missingEnvError("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN");
  if (!projectId) throw missingEnvError("NEXT_PUBLIC_FIREBASE_PROJECT_ID");
  if (!appId) throw missingEnvError("NEXT_PUBLIC_FIREBASE_APP_ID");

  const app = initializeApp({
    apiKey,
    authDomain,
    projectId,
    appId,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  });

  return app;
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp());
}
