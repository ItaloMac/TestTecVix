// frontend-react-vix-test/src/hooks/useAuth.tsx
import { useZUserProfile } from "../stores/useZUserProfile";
import { useLogin } from "./useLogin";

export const useAuth = () => {
  const { token, idUser, isLogged } = useZUserProfile();
  const { goLogout } = useLogin();

  const isTokenExpired = (token: string): boolean => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const isExpired = payload.exp * 1000 < Date.now();
      return isExpired;
    } catch (error) {
      console.error("Erro ao verificar expiração do token:", error);
      return true;
    }
  };

  const getAuth = () => {
    console.log("Verificando autenticação:", {
      hasToken: !!token,
      hasIdUser: !!idUser,
      isLogged,
    });

    if (!token || !idUser || !isLogged) {
      return null; 
    }

    if (isTokenExpired(token)) {
      goLogout();
      return null;
    }

    return { Authorization: `Bearer ${token}` };
  };

  const checkAuth = () => {
    if (!token || !idUser || !isLogged) {
      return false;
    }
    return !isTokenExpired(token);
  };

  return {
    getAuth,
    checkAuth,
    isAuthenticated: checkAuth(),
  };
};
