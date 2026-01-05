import { initializeApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import { getAuth, Auth } from 'firebase/auth';

// Проверяем наличие и валидность конфигурации Firebase
const getEnvVar = (key: string): string | undefined => {
  const value = import.meta.env[key];
  if (!value || typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  // Игнорируем пустые строки и заглушки
  if (trimmed === '' || 
      trimmed === 'demo-api-key' || 
      trimmed === 'demo-project' ||
      trimmed.startsWith('placeholder') ||
      trimmed === 'undefined') {
    return undefined;
  }
  return trimmed;
};

const apiKey = getEnvVar('VITE_FIREBASE_API_KEY');
const projectId = getEnvVar('VITE_FIREBASE_PROJECT_ID');
// Firebase API ключи обычно начинаются с 'AIza' или имеют длину > 20 символов
const isValidApiKey = apiKey && apiKey.length > 10;
const hasFirebaseConfig = !!(isValidApiKey && projectId);

// Безопасная инициализация Firebase
let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;
let auth: Auth | null = null;

if (hasFirebaseConfig) {
  try {
    const firebaseConfig = {
      apiKey: apiKey!,
      projectId: projectId!,
      storageBucket: getEnvVar('VITE_FIREBASE_STORAGE_BUCKET') || `${projectId}.appspot.com`,
      authDomain: getEnvVar('VITE_FIREBASE_AUTH_DOMAIN') || `${projectId}.firebaseapp.com`,
      messagingSenderId: getEnvVar('VITE_FIREBASE_MESSAGING_SENDER_ID') || '',
      appId: getEnvVar('VITE_FIREBASE_APP_ID') || '',
    };
    
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    storage = getStorage(app);
    auth = getAuth(app);
  } catch (error) {
    console.warn('Firebase initialization failed:', error);
    // Убеждаемся, что переменные установлены в null при ошибке
    app = null;
    db = null;
    storage = null;
    auth = null;
  }
} else {
  console.info('Firebase is not configured. Some features may be unavailable.');
}

// Экспорт сервисов Firebase
export { app, db, storage, auth };


