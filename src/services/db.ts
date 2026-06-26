import { collection, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { Project, Suggestion } from "../types";
import { PROJECTS, SUGGESTIONS } from "../constants/seed";

export const getProjects = async (): Promise<Project[]> => {
  const snapshot = await getDocs(collection(db, "projects"));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
};

export const searchProjects = async (query: string): Promise<Project[]> => {
  const all = await getProjects();
  const q = query.toLowerCase();
  return all.filter((p) => p.title.toLowerCase().includes(q));
};

export const getSuggestion = async (title: string): Promise<Suggestion | null> => {
  const snap = await getDoc(doc(db, "suggestions", title));
  return snap.exists() ? (snap.data() as Suggestion) : null;
};

export const getSuggestions = async (): Promise<Record<string, Suggestion>> => {
  const snapshot = await getDocs(collection(db, "suggestions"));
  const data: Record<string, Suggestion> = {};
  snapshot.docs.forEach((d) => { data[d.id] = d.data() as Suggestion; });
  return data;
};

export const seedFirestoreIfEmpty = async () => {
  const projectsSnap = await getDocs(collection(db, "projects"));
  if (!projectsSnap.empty) return;

  for (let i = 0; i < PROJECTS.length; i++) {
    await setDoc(doc(db, "projects", String(i + 1)), PROJECTS[i]);
  }
  for (const s of SUGGESTIONS) {
    await setDoc(doc(db, "suggestions", s.title), s);
  }
};
