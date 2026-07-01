import { create } from "zustand";

export type PaintColor = {
  id: string;
  label: string;
  hex: string;
};

export const PAINT_COLORS: PaintColor[] = [
  { id: "obsidian", label: "Obsidian Black", hex: "#0E0E10" },
  { id: "chrome", label: "Chrome Silver", hex: "#C7CBD1" },
  { id: "ember", label: "Ember Red", hex: "#E4483A" },
  { id: "dusk", label: "Dusk Blue", hex: "#2B4A6F" },
  { id: "graphite", label: "Graphite Grey", hex: "#4A4A50" },
  { id: "amber", label: "Headlight Amber", hex: "#F2A65A" },
];

type CarStore = {
  activeColor: PaintColor;
  setActiveColor: (color: PaintColor) => void;
  doorsOpen: boolean;
  toggleDoors: () => void;
  lightsOn: boolean;
  setLightsOn: (on: boolean) => void;
  wheelStyle: "standard" | "sport";
  setWheelStyle: (style: "standard" | "sport") => void;
  scrollProgress: number;
  setScrollProgress: (p: number) => void;
};

export const useCarStore = create<CarStore>((set) => ({
  activeColor: PAINT_COLORS[0],
  setActiveColor: (color) => set({ activeColor: color }),
  doorsOpen: false,
  toggleDoors: () => set((s) => ({ doorsOpen: !s.doorsOpen })),
  lightsOn: false,
  setLightsOn: (on) => set({ lightsOn: on }),
  wheelStyle: "standard",
  setWheelStyle: (style) => set({ wheelStyle: style }),
  scrollProgress: 0,
  setScrollProgress: (p) => set({ scrollProgress: p }),
}));
