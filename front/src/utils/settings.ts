import { Settings } from "../types/type";

const STORAGE_KEY = "pomodoro-settings";

const DEFAULT_SETTINGS: Settings = {
  name: "デフォルト",
  volume: 50,
};

export const clampVolume = (volume: unknown): number => {
  if (typeof volume !== "number" || !Number.isFinite(volume)) {
    return DEFAULT_SETTINGS.volume;
  }
  return Math.min(100, Math.max(0, Math.round(volume)));
};

export const loadSettings = (): Settings => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return {
      name: typeof saved.name === "string" ? saved.name : DEFAULT_SETTINGS.name,
      volume: clampVolume(saved.volume),
    };
  } catch {
    // 保存値が壊れている、またはlocalStorageが使えない環境
    return { ...DEFAULT_SETTINGS };
  }
};

export const saveSettings = (settings: Settings): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.warn("設定を保存できませんでした", error);
  }
};
