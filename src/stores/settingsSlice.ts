import { create } from "zustand"
import { type Settings, SettingsSchema } from "../schemas/metrics-schema"

const STORAGE_KEY = "dashboard_settings"
const defaults = SettingsSchema.parse({})

type State = Settings & { 
    load: () => void 
}

export const useSettingsStore = create<State>((set) => ({
    ...defaults,
    load: () => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            set(SettingsSchema.parse(JSON.parse(raw)));
        } catch (error) {
            console.log("Error loading settings", error);
        }
    },
}))
