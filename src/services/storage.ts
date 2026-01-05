import { ref, uploadBytes, getDownloadURL, deleteObject, listAll } from 'firebase/storage';
import { storage } from './firebase';

// Загрузить изображения проекта
export const uploadImages = async (projectId: string, files: File[]) => {
  if (!storage) {
    throw new Error('Firebase Storage is not configured.');
  }
  try {
    const urls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const storageRef = ref(storage, `projects/${projectId}/${String(i + 1).padStart(2, '0')}`);
      await uploadBytes(storageRef, files[i]);
      const url = await getDownloadURL(storageRef);
      urls.push(url);
    }
    return urls;
  } catch (error) {
    console.error('Ошибка:', error);
    throw error;
  }
};

// Удалить всю папку с изображениями проекта
export const deleteProjectFolder = async (projectId: string) => {
  if (!storage) {
    console.warn('Firebase Storage is not configured. Skipping folder deletion.');
    return;
  }
  try {
    const list = await listAll(ref(storage, `projects/${projectId}`));
    for (const item of list.items) {
      await deleteObject(item);
    }
  } catch (error) {
    console.error('Ошибка:', error);
    throw error;
  }
};


