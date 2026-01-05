import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/services/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthCtx = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Режим разработки: если Firebase не настроен, используем локальную авторизацию
  const isDevMode = !auth || (typeof auth === 'object' && Object.keys(auth).length === 0);
  const [devUser, setDevUser] = useState<{ email: string } | null>(
    isDevMode ? (localStorage.getItem('dev_admin') ? { email: 'admin@dev.local' } : null) : null
  );

  useEffect(() => {
    // Проверяем, что auth инициализирован
    if (!auth || isDevMode) {
      setLoading(false);
      return;
    }
    
    try {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setLoading(false);
      });
      return () => unsubscribe();
    } catch (error) {
      console.warn('Auth state listener failed:', error);
      setLoading(false);
    }
  }, [isDevMode]);

  const login = async (email: string, password: string) => {
    // Режим разработки: простой вход без проверки пароля
    if (isDevMode) {
      console.info('🔧 Dev mode: Login without Firebase');
      setDevUser({ email });
      localStorage.setItem('dev_admin', 'true');
      return;
    }
    
    if (!auth) {
      throw new Error('Firebase Auth is not configured');
    }
    await signInWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    if (isDevMode) {
      setDevUser(null);
      localStorage.removeItem('dev_admin');
      return;
    }
    
    if (!auth) {
      return;
    }
    await signOut(auth);
  };

  // В режиме разработки используем devUser, иначе user из Firebase
  const currentUser = isDevMode ? devUser : user;

  return (
    <AuthCtx.Provider value={{ user: currentUser as User | null, loading, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthCtx);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};


