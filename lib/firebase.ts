import { initializeApp, getApps, getApp } from "firebase/app";
import {
  doc,
  getDoc,
  getFirestore,
  setDoc,
} from "firebase/firestore";

import { ProgressDocument } from "@/lib/types";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const progressDocumentRefPath = ["progress", "current"] as const;

function getFirebaseApp() {
  if (getApps().length) {
    return getApp();
  }

  if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) {
    throw new Error("Firebase environment variables are not configured.");
  }

  return initializeApp(firebaseConfig);
}

function getProgressDocRef() {
  const firestore = getFirestore(getFirebaseApp());
  return doc(firestore, ...progressDocumentRefPath);
}

export async function fetchProgress(): Promise<ProgressDocument> {
  const snapshot = await getDoc(getProgressDocRef());

  if (!snapshot.exists()) {
    return {
      totalSaved: 0,
      goal: 1,
      lastUpdated: "",
      message: "The journey is just getting started.",
    };
  }

  const data = snapshot.data() as Partial<ProgressDocument>;

  return {
    totalSaved: typeof data.totalSaved === "number" ? data.totalSaved : 0,
    goal: typeof data.goal === "number" && data.goal > 0 ? data.goal : 1,
    lastUpdated: typeof data.lastUpdated === "string" ? data.lastUpdated : "",
    message: typeof data.message === "string" ? data.message : "",
  };
}

export async function updateProgress(progress: ProgressDocument) {
  await setDoc(getProgressDocRef(), progress, { merge: true });
}
