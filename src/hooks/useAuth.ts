import { useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import { getCurrentUser, signIn as authSignIn, signOut as authSignOut } from '../services/authApi';
import { subscribeToStore } from '../services/storage';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const checkUser = useCallback(async () => {
    try {
      const u = await getCurrentUser();
      setUser(u);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkUser();
    const unsubscribe = subscribeToStore(() => {
      checkUser();
    });
    return unsubscribe;
  }, [checkUser]);

  const login = async (email: string, password?: string, rememberMe?: boolean) => {
    setLoading(true);
    try {
      const loggedIn = await authSignIn(email, password, rememberMe);
      setUser(loggedIn);
      return loggedIn;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authSignOut();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    logout,
  };
}
