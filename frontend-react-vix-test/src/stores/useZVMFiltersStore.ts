import { create } from "zustand";
import { TOptions } from "../types/FormType";

export interface IVMFilters {
  searchName: string;
  statusFilter: TOptions | null;
  brandMasterFilter: TOptions | null;
  onlyMyVMs: boolean;
}

interface IVMFiltersStore extends IVMFilters {
  setSearchName: (value: string) => void;
  setStatusFilter: (value: TOptions | null) => void;
  setBrandMasterFilter: (value: TOptions | null) => void;
  setOnlyMyVMs: (value: boolean) => void;
  resetFilters: () => void;
}

const INIT_STATE: IVMFilters = {
  searchName: "",
  statusFilter: null,
  brandMasterFilter: null,
  onlyMyVMs: false,
};

export const useZVMFilters = create<IVMFiltersStore>((set) => ({
  ...INIT_STATE,
  setSearchName: (value) => set({ searchName: value }),
  setStatusFilter: (value) => set({ statusFilter: value }),
  setBrandMasterFilter: (value) => set({ brandMasterFilter: value }),
  setOnlyMyVMs: (value) => set({ onlyMyVMs: value }),
  resetFilters: () => set(INIT_STATE),
}));
