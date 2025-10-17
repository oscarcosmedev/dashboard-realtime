import { create } from "zustand"
import type { MetricPoint } from "../schemas/metrics-schema"
import { useSettingsStore } from "./settingsSlice"

type Status = "idle" | "loading" | "live" | "error"

type MetricsState = {
    status: Status
    points: MetricPoint[]
    last?: MetricPoint
    setStatus: (state: Status) => void
    pushPoint: (point: MetricPoint) => void
    clear: () => void
};

export const useMetricsStore = create<MetricsState>((set, get) => ({
    status: "idle",
    points: [],
    last: undefined,

    setStatus: (state: Status) => {
        set({ status: state });
    },
    clear: () => {
        set({
            status: "idle",
            points: [],
            last: undefined,
        });
    },
    pushPoint: (point: MetricPoint) => {
        const current = get()
        const { rangeMinutes, intervalMs } = useSettingsStore.getState()
        const ticksPerMin = Math.max(1, Math.floor(60000 / intervalMs))
        const keep = Number(rangeMinutes) * ticksPerMin
        const pts = [...current.points, point]
        const newPoints = pts.length > keep ? pts.slice(pts.length - keep) : pts

        // Solo actualiza si hay cambios reales
        if (
            current.last !== point || 
            current.points.length !== newPoints.length || 
            current.status !== "live"
        ) {
            set({
                points: newPoints,
                last: point,
                status: "live",
            })
        }
    },
}))
