"use client";

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import { getFirebaseAuth } from "./client";

export type AuthState =
  | { status: "loading"; user: null }
  | { status: "signed-out"; user: null }
  | { status: "signed-in"; user: User };

export function subscribeToAuth(callback: (state: AuthState) => void) {
  callback({ status: "loading", user: null });

  const auth = getFirebaseAuth();
  return onAuthStateChanged(auth, (user) => {
    if (!user) callback({ status: "signed-out", user: null });
    else callback({ status: "signed-in", user });
  });
}

export async function signIn(email: string, password: string) {
  const auth = getFirebaseAuth();
  await signInWithEmailAndPassword(auth, email, password);
}

export async function signUp(email: string, password: string) {
  const auth = getFirebaseAuth();
  await createUserWithEmailAndPassword(auth, email, password);
}

export async function signOut() {
  const auth = getFirebaseAuth();
  await firebaseSignOut(auth);
}
