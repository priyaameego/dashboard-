import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
  isRealFirebaseConfigured
} from '../firebase/config';
import type { UserProfile } from '../types';
import { encryptData, decryptData, cleanupLegacyPlainKeys } from '../utils/secureStorage';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  isRealFirebase: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, companyName?: string) => Promise<void>;
  loginWithGoogle: (customEmail?: string, customName?: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  demoLogin: (role?: 'Super Admin' | 'HR Manager' | 'Employee') => Promise<void>;
  error: string | null;
  clearError: () => void;
}

const SEC_AUTH_KEY = '__sec_auth_token';

const defaultAdminUser: UserProfile = {
  uid: 'demo-admin-uid-001',
  email: 'admin@payrolehr.com',
  displayName: 'System Admin',
  role: 'Super Admin',
  companyName: 'Ameego Labs',
  initials: 'SA',
  photoURL: null
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const getInitials = (name?: string | null): string => {
    if (!name) return 'SA';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  useEffect(() => {
    cleanupLegacyPlainKeys();

    if (isRealFirebaseConfigured && auth) {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          const profile: UserProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || 'System Admin',
            photoURL: firebaseUser.photoURL,
            role: 'Super Admin',
            companyName: 'Ameego Labs',
            initials: getInitials(firebaseUser.displayName || firebaseUser.email || 'System Admin')
          };
          setUser(profile);
          localStorage.setItem(SEC_AUTH_KEY, encryptData(profile));
        } else {
          // Check local storage for mock fallback session if any
          const savedMockUser = decryptData<UserProfile | null>(localStorage.getItem(SEC_AUTH_KEY), null);
          if (savedMockUser && !isRealFirebaseConfigured) {
            setUser(savedMockUser);
          } else {
            setUser(null);
          }
        }
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
      // Offline / Local Demo mode
      const saved = decryptData<UserProfile | null>(localStorage.getItem(SEC_AUTH_KEY), null);
      if (saved) {
        setUser(saved);
      } else {
        setUser(null);
      }
      setLoading(false);
    }
  }, []);

  const clearError = () => setError(null);

  const login = async (email: string, password: string) => {
    setError(null);
    setLoading(true);
    try {
      if (isRealFirebaseConfigured && auth) {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        const fbUser = cred.user;
        const profile: UserProfile = {
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: fbUser.displayName || 'System Admin',
          photoURL: fbUser.photoURL,
          role: 'Super Admin',
          companyName: 'Ameego Labs',
          initials: getInitials(fbUser.displayName || fbUser.email || 'System Admin')
        };
        setUser(profile);
        localStorage.setItem(SEC_AUTH_KEY, encryptData(profile));
      } else {
        // Universal instant login for ANY email & password
        await new Promise((res) => setTimeout(res, 350));
        const username = email.split('@')[0] || 'User';
        const formattedName = username
          .replace(/[._-]/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());

        const profile: UserProfile = {
          uid: 'user-' + Date.now(),
          email: email.toLowerCase(),
          displayName: formattedName || 'System Admin',
          role: 'Super Admin',
          companyName: 'Ameego Labs',
          initials: getInitials(formattedName),
          photoURL: null
        };
        setUser(profile);
        localStorage.setItem(SEC_AUTH_KEY, encryptData(profile));
      }
    } catch (err: any) {
      console.error("Login error:", err);
      let msg = err.message || 'Failed to sign in. Please check your credentials.';
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
        msg = 'Invalid email or password.';
      } else if (err.code === 'auth/user-not-found') {
        msg = 'No user account found with this email.';
      }
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string, companyName?: string) => {
    setError(null);
    setLoading(true);
    try {
      if (isRealFirebaseConfigured && auth) {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (cred.user) {
          await updateProfile(cred.user, { displayName: name });
        }
        const profile: UserProfile = {
          uid: cred.user.uid,
          email: cred.user.email,
          displayName: name,
          photoURL: cred.user.photoURL,
          role: 'Super Admin',
          companyName: companyName || 'Ameego Labs',
          initials: getInitials(name)
        };
        setUser(profile);
        localStorage.setItem(SEC_AUTH_KEY, encryptData(profile));
      } else {
        // Universal instant sign up
        await new Promise((res) => setTimeout(res, 350));
        const profile: UserProfile = {
          uid: 'user-' + Date.now(),
          email: email.toLowerCase(),
          displayName: name || 'User',
          role: 'Super Admin',
          companyName: companyName || 'Ameego Labs',
          initials: getInitials(name || email),
          photoURL: null
        };
        setUser(profile);
        localStorage.setItem(SEC_AUTH_KEY, encryptData(profile));
      }
    } catch (err: any) {
      console.error("Signup error:", err);
      let msg = err.message || 'Failed to create account.';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (customEmail?: string, customName?: string) => {
    setError(null);
    setLoading(true);
    try {
      if (isRealFirebaseConfigured && auth && googleProvider) {
        const result = await signInWithPopup(auth, googleProvider);
        const fbUser = result.user;
        const profile: UserProfile = {
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: fbUser.displayName || 'Google User',
          photoURL: fbUser.photoURL,
          role: 'Super Admin',
          companyName: 'Ameego Labs',
          initials: getInitials(fbUser.displayName || 'Google User')
        };
        setUser(profile);
        localStorage.setItem(SEC_AUTH_KEY, encryptData(profile));
      } else {
        // Instant simulated Google popup / sign-in
        await new Promise((res) => setTimeout(res, 400));
        const userEmail = customEmail || 'priya.sharma@gmail.com';
        const userName = customName || 'Priya Sharma';
        const googleUser: UserProfile = {
          uid: 'google-' + Date.now(),
          email: userEmail,
          displayName: userName,
          photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          role: 'Super Admin',
          companyName: 'Ameego Labs',
          initials: getInitials(userName)
        };
        setUser(googleUser);
        localStorage.setItem(SEC_AUTH_KEY, encryptData(googleUser));
      }
    } catch (err: any) {
      console.error("Google sign-in error:", err);
      setError(err.message || 'Google sign-in was cancelled or failed.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    setError(null);
    setLoading(true);
    try {
      if (isRealFirebaseConfigured && auth) {
        await sendPasswordResetEmail(auth, email);
      } else {
        await new Promise((res) => setTimeout(res, 600));
        // simulated email sending
      }
    } catch (err: any) {
      console.error("Reset password error:", err);
      setError(err.message || 'Failed to send password reset email.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      if (isRealFirebaseConfigured && auth) {
        await signOut(auth);
      }
    } catch (err) {
      console.error("Signout error:", err);
    } finally {
      setUser(null);
      localStorage.removeItem(SEC_AUTH_KEY);
    }
  };

  const demoLogin = async (role: 'Super Admin' | 'HR Manager' | 'Employee' = 'Super Admin') => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 300));
    const demoProfile: UserProfile = {
      uid: 'demo-system-admin',
      email: 'admin@payrolehr.com',
      displayName: 'System Admin',
      role: role,
      companyName: 'Ameego Labs',
      initials: 'SA',
      photoURL: null
    };
    setUser(demoProfile);
    localStorage.setItem(SEC_AUTH_KEY, encryptData(demoProfile));
    setLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isRealFirebase: isRealFirebaseConfigured,
        login,
        signup,
        loginWithGoogle,
        resetPassword,
        logout,
        demoLogin,
        error,
        clearError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
