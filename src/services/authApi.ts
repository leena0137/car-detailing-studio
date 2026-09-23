import { User } from '../types';
import { getStoredUser, setStoredUser } from './storage';

export async function getCurrentUser(): Promise<User | null> {
  return getStoredUser();
}

export async function signIn(email: string, password?: string, rememberMe: boolean = true): Promise<User> {
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error('Please enter a valid email address.');
  }

  if (password && password.length < 4) {
    throw new Error('Password must be at least 4 characters long.');
  }

  // Generate user session representation compatible with Firebase Auth user credential
  const displayName = email.split('@')[0].replace(/[._]/g, ' ');
  const user: User = {
    id: `usr_${Date.now()}`,
    email: email.toLowerCase().trim(),
    name: displayName.charAt(0).toUpperCase() + displayName.slice(1) || 'Studio Administrator',
    role: 'admin',
  };

  if (rememberMe) {
    setStoredUser(user);
  } else {
    // Session-only
    sessionStorage.setItem('detail_studio_temp_auth', JSON.stringify(user));
    setStoredUser(user);
  }

  return user;
}

export async function signOut(): Promise<void> {
  sessionStorage.removeItem('detail_studio_temp_auth');
  setStoredUser(null);
}

export async function sendPasswordReset(email: string): Promise<boolean> {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error('Please enter a valid email address to reset password.');
  }
  // Simulated password reset trigger
  return true;
}
