import { ApiPayloadSchema, type MetricPoint } from "../schemas/metrics-schema"
import { useMetricsStore } from "../stores/metricsSlice"
import { useSettingsStore } from "../stores/settingsSlice"

let timer: number | undefined
let ctrl: AbortController | undefined

async function fetchPoint(): Promise<MetricPoint> {
    ctrl?.abort()
    ctrl = new AbortController()
    const base = import.meta.env.VITE_API_BASE || ""
    const res = await fetch(`${base}/metrics`, {
        cache: "no-store",
        signal: ctrl.signal,
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return ApiPayloadSchema.parse(await res.json()).point
}

export function startPolling() {

    stopPolling()
    useMetricsStore.getState().setStatus("loading")

    const tick = async () => {
        try {
            const data = await fetchPoint()
            useMetricsStore.getState().pushPoint(data)
        } catch {
            useMetricsStore.getState().setStatus("error")
        } finally {
            const { intervalMs } = useSettingsStore.getState()
            timer = window.setTimeout(tick, intervalMs)
        }
    }
    timer = window.setTimeout(tick, 0)
}

export function stopPolling() {
    if (timer) clearTimeout(timer)
    ctrl?.abort()
}
