import { create } from "zustand";
interface IResetAllStates {
  resetAllStates: () => void;
}

export const useZResetAllStates = create<IResetAllStates>(() => ({
  resetAllStates: () => {
    console.log("🔄 Resetando todos os estados...");

    try {
      localStorage.removeItem("user-profile");
      localStorage.removeItem("global-vars");
      localStorage.removeItem("vm-filters");
      console.log("✅ localStorage limpo");
    } catch (error) {
      console.error("Erro ao limpar localStorage:", error);
    }
  },
}));
