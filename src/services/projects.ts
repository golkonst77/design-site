import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, where, query, Timestamp, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import { Project } from '@/types';

// Получить только опубликованные проекты (для публичного портфолио)
export const getProjects = async () => {
  if (!db) {
    console.warn('Firebase is not configured. Returning empty projects list.');
    return [];
  }
  try {
    const snap = await getDocs(query(collection(db, 'projects'), where('published', '==', true)));
    return snap.docs.map(d => ({ id: d.id, ...d.data() })) as any[];
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
};

// Получить все проекты (для админки)
export const getAllProjects = async () => {
  if (!db) {
    console.warn('Firebase is not configured. Returning empty projects list.');
    return [];
  }
  try {
    const snap = await getDocs(collection(db, 'projects'));
    return snap.docs.map(d => ({ id: d.id, ...d.data() })) as any[];
  } catch (error) {
    console.error('Error fetching all projects:', error);
    return [];
  }
};

// Получить один проект по ID
export const getProject = async (id: string) => {
  if (!db) {
    console.warn('Firebase is not configured.');
    return null;
  }
  try {
    const docRef = doc(db, 'projects', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error fetching project:', error);
    return null;
  }
};

// Создать новый проект
export const addProject = async (data: any) => {
  if (!db) {
    throw new Error('Firebase is not configured.');
  }
  return await addDoc(collection(db, 'projects'), {
    ...data,
    createdAt: Timestamp.now()
  });
};

// Обновить данные проекта
export const updateProjectData = async (id: string, data: any) => {
  if (!db) {
    throw new Error('Firebase is not configured.');
  }
  await updateDoc(doc(db, 'projects', id), data);
};

// Удалить проект
export const deleteProjectData = async (id: string) => {
  if (!db) {
    throw new Error('Firebase is not configured.');
  }
  await deleteDoc(doc(db, 'projects', id));
};

