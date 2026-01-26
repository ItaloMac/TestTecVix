import { create } from "zustand";
interface IResetAllStates {
  resetAllStates: () => void;
}

export const useZResetAllStates = create<IResetAllStates>(() => ({
  resetAllStates: () => {
    try {
      localStorage.removeItem("user-profile");
      localStorage.removeItem("global-vars");
      localStorage.removeItem("vm-filters");
    } catch (error) {
      console.error("Erro ao limpar localStorage:", error);
    }
  },
}));
