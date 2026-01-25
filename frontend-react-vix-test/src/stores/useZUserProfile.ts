// frontend-react-vix-test/src/stores/useZUserProfile.ts
import { create } from "zustand";
import { middlewareLocalStorage } from "./middlewareLocalStorage";

export type TRole = "admin" | "manager" | "member";

export interface IUserProfile {
  idUser: string | null;
  profileImgUrl: string | null;
  objectName?: string;
  imageUrl?: string;
  username: string | null;
  isActive?: boolean;
  lastLoginDate?: string | Date;
  userEmail: string | null;
  token: string | null;
  idBrand: number | null;
  role: TRole | null;
  isLogged: boolean; // ✅ Mover para dentro da interface
}

const INIT_STATE: IUserProfile = {
  idUser: null,
  profileImgUrl: null,
  objectName: "",
  imageUrl: "",
  username: null,
  userEmail: null,
  token: null,
  idBrand: null,
  lastLoginDate: "",
  role: null,
  isActive: false,
  isLogged: false, // ✅ Adicionar no estado inicial
};

interface IUserProfileState extends IUserProfile {
  setUser: (user: Partial<IUserProfile>) => void;
  setAccessToken: (token: string) => void;
  setRole: (role: TRole | null) => void;
  setIdBrand: (idBrand: number | null) => void;
  setIdUser: (idUser: string) => void;
  setUsername: (username: string) => void;
  setUserEmail: (userEmail: string) => void;
  clearUser: () => void;
  updateLoginStatus: () => void; // ✅ Função para atualizar status
}

export const useZUserProfile = create<IUserProfileState>()(
  middlewareLocalStorage<IUserProfileState>("user-profile")(
    (set) => ({
      ...INIT_STATE,

      setUser: (user) => {
        set((state) => {
          const newState = { ...state, ...user };
          newState.isLogged = Boolean(newState.token && newState.idUser);
          
          console.log("👤 Usuário atualizado:", {
            idUser: newState.idUser,
            username: newState.username,
            hasToken: !!newState.token,
            role: newState.role,
            isLogged: newState.isLogged,
          });
          
          return newState;
        });
      },

      setAccessToken: (token) => {
        set((state) => {
          const newState = { ...state, token };
          newState.isLogged = Boolean(newState.token && newState.idUser);
          return newState;
        });
      },

      setRole: (role) => {
        set((state) => ({ ...state, role }));
      },

      setIdBrand: (idBrand) => {
        set((state) => ({ ...state, idBrand }));
      },

      setIdUser: (idUser) => {
        set((state) => {
          const newState = { ...state, idUser };
          newState.isLogged = Boolean(newState.token && newState.idUser);
          return newState;
        });
      },

      setUsername: (username) => {
        set((state) => ({ ...state, username }));
      },

      setUserEmail: (userEmail) => {
        set((state) => ({ ...state, userEmail }));
      },

      clearUser: () => {
        console.log("🗑️ Limpando dados do usuário...");
        set(INIT_STATE);
      },

      updateLoginStatus: () => {
        set((state) => ({
          ...state,
          isLogged: Boolean(state.token && state.idUser),
        }));
      },
    })
  )
);