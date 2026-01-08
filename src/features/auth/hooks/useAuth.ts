import { useAuthStore } from "@/src/application/store/auth-store";
import { login, logout, register } from "../services/auth-service";

export function useAuth() {
  const {
    currentUser,
    isAuthenticated: isAuth,
    setCurrentUser,
    logout: logoutStore,
  } = useAuthStore();

  return {
    currentUser,
    isAuthenticated: isAuth,

    login: (email: string, password: string) => {
      const result = login(email, password);
      return result;
    },
    register: (
      name: string,
      email: string,
      password: string,
      confirmPassword?: string
    ) => {
      const result = register(name, email, password, confirmPassword);
      return result;
    },
    logout: () => {
      logout();
    },
  };
}
