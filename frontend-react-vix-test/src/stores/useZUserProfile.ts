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
  isLogged: boolean;
}

export const useZUserProfile = create<IUserProfileState>()(
  middlewareLocalStorage<IUserProfileState>("user-profile")(
    (set, get) => ({
      ...INIT_STATE,
      
      get isLogged() {
        const state = get();
        return Boolean(state.token && state.idUser);
      },

      setUser: (user) => {
        set((state) => {
          const newState = { ...state, ...user };
          console.log("Usuário atualizado:", {
            idUser: newState.idUser,
            username: newState.username,
            hasToken: !!newState.token,
            role: newState.role,
          });
          return newState;
        });
      },

      setAccessToken: (token) => {
        set((state) => {
          return { ...state, token };
        });
      },

      setRole: (role) => {
        set((state) => {
          return { ...state, role };
        });
      },

      setIdBrand: (idBrand) => {
        set((state) => {
          return { ...state, idBrand };
        });
      },

      setIdUser: (idUser) => {
        set((state) => {
          return { ...state, idUser };
        });
      },

      setUsername: (username) => {
        set((state) => ({ ...state, username }));
      },

      setUserEmail: (userEmail) => {
        set((state) => ({ ...state, userEmail }));
      },

      clearUser: () => {
        set(INIT_STATE);
      },
    })
  )
);