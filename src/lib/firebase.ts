import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth";
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  query, 
  where, 
  getDocs, 
  deleteDoc,
  orderBy,
  addDoc
} from "firebase/firestore";

// Safe lazy Firebase Initialization
const env = (import.meta as any).env || {};
const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || "",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: env.VITE_FIREBASE_APP_ID || ""
};

const isFirebaseActive = !!(firebaseConfig.apiKey && firebaseConfig.projectId);

let app: any = null;
let auth: any = null;
let db: any = null;

if (isFirebaseActive) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    console.log("Firebase initialized successfully on client.");
  } catch (error) {
    console.warn("Firebase lazy init failed, falling back to secure localStorage engine.", error);
  }
} else {
  console.log("No Firebase config detected. Running on local-storage state engine.");
}

export { auth, db, isFirebaseActive };

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  targetRole?: string;
  targetCompanyType?: string;
  educationLevel?: string;
  availableHoursPerWeek?: number;
  currentSkills?: string[];
  badges?: string[];
  createdAt: string;
}

// Global persistence fallback interface using client-side localStorage
export const dbService = {
  // ---- USER SECTION ----
  async saveUserProfile(uid: string, profile: Partial<UserProfile>): Promise<void> {
    if (isFirebaseActive && db) {
      const userRef = doc(db, "users", uid);
      await setDoc(userRef, profile, { merge: true });
    } else {
      const key = `co_pilot_user_${uid}`;
      const existing = localStorage.getItem(key);
      const data = existing ? JSON.parse(existing) : {};
      localStorage.setItem(key, JSON.stringify({ ...data, ...profile, uid, updatedAt: new Date().toISOString() }));
    }
  },

  async getUserProfile(uid: string): Promise<UserProfile | null> {
    if (isFirebaseActive && db) {
      const userRef = doc(db, "users", uid);
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        return snap.data() as UserProfile;
      }
    } else {
      const key = `co_pilot_user_${uid}`;
      const data = localStorage.getItem(key);
      if (data) return JSON.parse(data) as UserProfile;
    }
    return null;
  },

  // ---- BLUEPRINTS HISTORY ----
  async saveBlueprint(uid: string, blueprint: any): Promise<string> {
    const id = blueprint.id || `blueprint_${Date.now()}`;
    const blueprintData = {
      ...blueprint,
      id,
      userId: uid,
      createdAt: blueprint.createdAt || new Date().toISOString()
    };

    if (isFirebaseActive && db) {
      await setDoc(doc(db, "blueprints", id), blueprintData);
    } else {
      const key = `co_pilot_blueprints_${uid}`;
      const existing = localStorage.getItem(key);
      const list = existing ? JSON.parse(existing) : [];
      const updated = list.filter((b: any) => b.id !== id);
      updated.push(blueprintData);
      localStorage.setItem(key, JSON.stringify(updated));
    }
    return id;
  },

  async getBlueprints(uid: string): Promise<any[]> {
    if (isFirebaseActive && db) {
      try {
        const q = query(
          collection(db, "blueprints"), 
          where("userId", "==", uid)
        );
        const snapshot = await getDocs(q);
        const results: any[] = [];
        snapshot.forEach((doc) => {
          results.push(doc.data());
        });
        return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      } catch (err) {
        console.error("Firestore get blueprints failure:", err);
      }
    }
    
    const key = `co_pilot_blueprints_${uid}`;
    const data = localStorage.getItem(key);
    if (data) {
      return (JSON.parse(data) as any[]).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return [];
  },

  async deleteBlueprint(uid: string, id: string): Promise<void> {
    if (isFirebaseActive && db) {
      await deleteDoc(doc(db, "blueprints", id));
    } else {
      const key = `co_pilot_blueprints_${uid}`;
      const data = localStorage.getItem(key);
      if (data) {
        const list = JSON.parse(data) as any[];
        const filtered = list.filter((item) => item.id !== id);
        localStorage.setItem(key, JSON.stringify(filtered));
      }
    }
  },

  // ---- MILESTONES PROGRESS ----
  async saveProgress(uid: string, blueprintId: string, completedRoadmapItems: any, completedProjects: any): Promise<void> {
    const data = {
      userId: uid,
      blueprintId,
      completedRoadmapItems,
      completedProjects,
      updatedAt: new Date().toISOString()
    };

    if (isFirebaseActive && db) {
      await setDoc(doc(db, "progress", `${uid}_${blueprintId}`), data);
    } else {
      localStorage.setItem(`co_pilot_progress_${uid}_${blueprintId}`, JSON.stringify(data));
    }
  },

  async getProgress(uid: string, blueprintId: string): Promise<any | null> {
    if (isFirebaseActive && db) {
      const snap = await getDoc(doc(db, "progress", `${uid}_${blueprintId}`));
      if (snap.exists()) {
        return snap.data();
      }
    } else {
      const item = localStorage.getItem(`co_pilot_progress_${uid}_${blueprintId}`);
      if (item) return JSON.parse(item);
    }
    return null;
  },

  // ---- DISCORD-STYLE CHAT ASSISTANT HISTORY ----
  async saveChatMessage(uid: string, roomId: string, chatHistory: any[]): Promise<void> {
    const data = {
      id: roomId,
      userId: uid,
      messages: chatHistory,
      updatedAt: new Date().toISOString()
    };

    if (isFirebaseActive && db) {
      await setDoc(doc(db, "chat_rooms", roomId), data);
    } else {
      localStorage.setItem(`co_pilot_chat_${roomId}`, JSON.stringify(data));
    }
  },

  async getChatMessage(roomId: string): Promise<any[] | null> {
    if (isFirebaseActive && db) {
      const snap = await getDoc(doc(db, "chat_rooms", roomId));
      if (snap.exists()) {
        return snap.data().messages;
      }
    } else {
      const item = localStorage.getItem(`co_pilot_chat_${roomId}`);
      if (item) return JSON.parse(item).messages;
    }
    return null;
  }
};
