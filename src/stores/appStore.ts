import { create } from "zustand";

type Screen = "theory" | "traffic" | "signs" | "exam";

interface AppState {
  screen: Screen;
  setScreen: (screen: Screen) => void;
}

export const useAppStore = create<AppState>((set) => ({
  screen: "theory",
  setScreen: (screen) => set({ screen }),
}));
