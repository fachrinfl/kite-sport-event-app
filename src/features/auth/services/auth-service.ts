import {
  authenticateUser,
  createUser,
  getCurrentUser,
  setCurrentUser,
  getUserByEmail,
} from '@/src/features/users/services/user-service';
import { useAuthStore } from '@/src/application/store/auth-store';
import { User } from '@/src/shared/types';
import { validateRequired, validateEmail, validatePassword } from '@/src/shared/utils/validation';

export function login(email: string, password: string): { success: boolean; user?: User; error?: string } {
  const emailError = validateRequired(email, 'Email') || validateEmail(email);
  if (emailError) {
    return { success: false, error: emailError };
  }

  const passwordError = validateRequired(password, 'Password');
  if (passwordError) {
    return { success: false, error: passwordError };
  }

  const user = authenticateUser(email, password);
  if (!user) {
    return { success: false, error: 'Invalid email or password' };
  }

  useAuthStore.getState().setCurrentUser(user);

  return { success: true, user };
}

export function register(
  name: string,
  email: string,
  password: string,
  confirmPassword?: string
): { success: boolean; user?: User; error?: string } {
  const nameError = validateRequired(name, 'Name');
  if (nameError) {
    return { success: false, error: nameError };
  }

  const emailError = validateRequired(email, 'Email') || validateEmail(email);
  if (emailError) {
    return { success: false, error: emailError };
  }

  const passwordError = validateRequired(password, 'Password') || validatePassword(password);
  if (passwordError) {
    return { success: false, error: passwordError };
  }

  if (confirmPassword && password !== confirmPassword) {
    return { success: false, error: 'Passwords do not match' };
  }

  if (getUserByEmail(email)) {
    return { success: false, error: 'Email already taken' };
  }

  try {
    const user = createUser({ name, email, password });
    setCurrentUser(user);
    useAuthStore.getState().setCurrentUser(user);

    return { success: true, user };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to create account' };
  }
}

export function logout(): void {
  setCurrentUser(null);
  useAuthStore.getState().logout();
}

export function isAuthenticated(): boolean {
  const currentUser = getCurrentUser();
  return !!currentUser;
}

export function getAuthUser(): User | null {
  return getCurrentUser();
}

export function initializeAuth(): void {
  const currentUser = getCurrentUser();
  if (currentUser) {
    useAuthStore.getState().setCurrentUser(currentUser);
  }
}
