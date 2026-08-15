import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile as firebaseUpdateProfile
} from 'firebase/auth';
import { auth, googleProvider, testConnection } from '../lib/firebase';
import { firestoreService } from '../services/firestoreService';
import { User, AuthState } from '../types';
import { api } from '../services/api';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (name: string, email: string, password: string, confirmPassword?: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('plant_app_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Test Firestore connection on app boot
  useEffect(() => {
    testConnection();
  }, []);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userToken = await firebaseUser.getIdToken();
          localStorage.setItem('plant_app_token', userToken);
          setToken(userToken);

          // Sync or load user profile from Firestore
          const profile = await firestoreService.saveUserProfile({
            uid: firebaseUser.uid,
            email: firebaseUser.email || 'user@agri.ai',
            name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Agri User'
          });
          setUser(profile);
        } catch (err) {
          console.error('Error syncing Firebase user with Firestore:', err);
        }
      } else {
        // Fallback check local token if user used server demo auth
        const storedToken = localStorage.getItem('plant_app_token');
        if (storedToken && !user) {
          try {
            const currentUser = await api.getCurrentUser();
            setUser(currentUser);
            setToken(storedToken);
          } catch {
            setUser(null);
            setToken(null);
          }
        }
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const checkAuth = async () => {
    if (auth.currentUser) {
      const userToken = await auth.currentUser.getIdToken(true);
      setToken(userToken);
      localStorage.setItem('plant_app_token', userToken);
    }
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const userToken = await result.user.getIdToken();
      localStorage.setItem('plant_app_token', userToken);
      setToken(userToken);

      const profile = await firestoreService.saveUserProfile({
        uid: result.user.uid,
        email: result.user.email || '',
        name: result.user.displayName || 'Farmer User'
      });
      setUser(profile);
    } catch (err: any) {
      console.error('Google Auth Login Error:', err);
      throw new Error(err.message || 'Google Sign-In failed');
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Try Firebase Auth email login
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const userToken = await credential.user.getIdToken();
      localStorage.setItem('plant_app_token', userToken);
      setToken(userToken);

      const profile = await firestoreService.saveUserProfile({
        uid: credential.user.uid,
        email: credential.user.email || email,
        name: credential.user.displayName || email.split('@')[0]
      });
      setUser(profile);
    } catch (firebaseErr: any) {
      // Fallback to demo server auth if email auth disabled or demo user
      try {
        const res = await api.login({ email, password });
        localStorage.setItem('plant_app_token', res.token);
        setToken(res.token);
        setUser(res.user);
      } catch (serverErr: any) {
        throw new Error(firebaseErr.message || serverErr.message || 'Login failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string, confirmPassword?: string) => {
    setIsLoading(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await firebaseUpdateProfile(credential.user, { displayName: name });
      const userToken = await credential.user.getIdToken();
      localStorage.setItem('plant_app_token', userToken);
      setToken(userToken);

      const profile = await firestoreService.saveUserProfile({
        uid: credential.user.uid,
        email,
        name
      });
      setUser(profile);
    } catch (firebaseErr: any) {
      try {
        const res = await api.register({ name, email, password, confirmPassword });
        localStorage.setItem('plant_app_token', res.token);
        setToken(res.token);
        setUser(res.user);
      } catch (serverErr: any) {
        throw new Error(firebaseErr.message || serverErr.message || 'Registration failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
    } catch {}
    api.logout().catch(() => {});
    localStorage.removeItem('plant_app_token');
    setUser(null);
    setToken(null);
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        isLoading,
        login,
        loginWithGoogle,
        register,
        logout,
        updateUser,
        checkAuth
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
