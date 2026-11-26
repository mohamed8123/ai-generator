// ==========================================================================
// Firebase 13.3.0 Modular Configuration & Services
// Project: ClipCraft AI - Video Script Generator
// ==========================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  limit, 
  serverTimestamp 
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";
import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-analytics.js";

// Firebase configuration provided
const firebaseConfig = {
  apiKey: "AIzaSyAgUjBSEL59zK7Kru0wA2Mue86bGi4C5mU",
  authDomain: "menu-d603d.firebaseapp.com",
  projectId: "menu-d603d",
  storageBucket: "menu-d603d.firebasestorage.app",
  messagingSenderId: "967166746192",
  appId: "1:967166746192:web:2eb4450e4afad38b6e7b55",
  measurementId: "G-QC18MZJDR3"
};

// Initialize Firebase App
export const app = initializeApp(firebaseConfig);

// Initialize Firestore Database
export const db = getFirestore(app);

// Initialize Analytics safely (supports browser environments)
let analytics = null;
try {
  analytics = getAnalytics(app);
} catch (e) {
  console.info("Firebase Analytics running in offline/local mode or disabled by environment:", e.message);
}
export { analytics };

/**
 * Log an analytics event safely
 * @param {string} eventName 
 * @param {object} params 
 */
export function trackAnalyticsEvent(eventName, params = {}) {
  try {
    if (analytics) {
      logEvent(analytics, eventName, {
        app_name: "ClipCraft AI Generator",
        timestamp: new Date().toISOString(),
        ...params
      });
    }
  } catch (err) {
    console.debug("Analytics event skipped:", err.message);
  }
}

/**
 * Save a generated script to Firestore
 * @param {object} scriptData 
 * @returns {Promise<string>} Document ID
 */
export async function saveScriptToFirestore(scriptData) {
  try {
    const scriptsRef = collection(db, "generated_scripts");
    const docRef = await addDoc(scriptsRef, {
      ...scriptData,
      createdAt: serverTimestamp(),
      clientTimestamp: new Date().toISOString()
    });
    trackAnalyticsEvent("script_saved_to_firestore", { docId: docRef.id });
    return docRef.id;
  } catch (error) {
    console.error("Error saving script to Firestore:", error);
    throw error;
  }
}

/**
 * Save or bookmark a favorite script in Firestore
 * @param {object} scriptData 
 * @returns {Promise<string>} Document ID
 */
export async function saveFavoriteScript(scriptData) {
  try {
    const favRef = collection(db, "favorite_scripts");
    const docRef = await addDoc(favRef, {
      ...scriptData,
      isFavorite: true,
      savedAt: serverTimestamp(),
      clientTimestamp: new Date().toISOString()
    });
    trackAnalyticsEvent("script_favorited", { docId: docRef.id });
    return docRef.id;
  } catch (error) {
    console.error("Error saving favorite script:", error);
    throw error;
  }
}

/**
 * Retrieve recent generated scripts from Firestore
 * @param {number} count 
 * @returns {Promise<Array>}
 */
export async function fetchRecentScripts(count = 10) {
  try {
    const scriptsRef = collection(db, "generated_scripts");
    const q = query(scriptsRef, orderBy("createdAt", "desc"), limit(count));
    const querySnapshot = await getDocs(q);
    const results = [];
    querySnapshot.forEach((doc) => {
      results.push({ id: doc.id, ...doc.data() });
    });
    return results;
  } catch (error) {
    console.warn("Firestore fetch notice (may need index or rules):", error.message);
    // Fallback attempt without orderBy if composite index is pending
    try {
      const scriptsRef = collection(db, "generated_scripts");
      const q = query(scriptsRef, limit(count));
      const querySnapshot = await getDocs(q);
      const results = [];
      querySnapshot.forEach((doc) => {
        results.push({ id: doc.id, ...doc.data() });
      });
      return results;
    } catch (fallbackErr) {
      console.error("Failed to fetch scripts:", fallbackErr);
      return [];
    }
  }
}
