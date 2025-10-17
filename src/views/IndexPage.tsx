import { useEffect, useMemo } from "react"
import { useMetricsStore } from "../stores/metricsSlice"
import { useSettingsStore } from "../stores/settingsSlice"
import { KPICard, type Intent } from "../components/KPICard"
import { AlertBadge, type Severity } from "../components/AlertBadge"
import { LineChart } from "../components/LineChart"
import { startPolling, stopPolling } from "../services/MetricsServices"
import Spinner from "../components/Spinner"

// Función helper para convertir severity a intent de manera type-safe
function severityToIntent(severity: Severity): Intent {
    return severity === "ok" ? "default" : severity
}

export default function IndexPage() {

    const { points, last, status } = useMetricsStore()
    const { currency, rangeMinutes, thresholds, load } = useSettingsStore()

    useEffect(() => {
        load()
        startPolling()
        return () => stopPolling()
    }, [load])

    // Formatters memorizados
    const nfARS = useMemo(() => new Intl.NumberFormat("es-AR", { style: "currency", currency }), [currency])
    const nfInt = useMemo(() => new Intl.NumberFormat("es-AR"), [])

    // Cálculos optimizados agrupados
    const { labels, values, totalRevenueWindow } = useMemo(() => {
        const now = Date.now()
        const rangeMs = Number(rangeMinutes) * 60_000
        const filtered = points.filter(p => p.ts >= now - rangeMs)
        
        return {
            labels: filtered.map(p => new Date(p.ts).toLocaleTimeString("es-AR", { hour12: false })),
            values: filtered.map(p => p.revenue),
            totalRevenueWindow: filtered.reduce((a, b) => a + b.revenue, 0)
        }
    }, [points, rangeMinutes])

    const churn = last?.churnPct ?? 0
    const severity: Severity = churn >= thresholds.churnCritical ? "critical" : churn >= thresholds.churnWarn ? "warn" : "ok"

    return (
        <>
            {status === "loading" ? (
                <Spinner />
            ) : (
                <>
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-slate-300 flex items-center gap-2">
                            Estado: <span className="font-medium">{status}</span>
                            {/* {status === "loading" && <Spinner />} */}
                        </div>
                        {last && 
                            <AlertBadge 
                                severity={severity} 
                                text={severity === "ok" ? `Churn saludable (${churn.toFixed(1)}%)` : `Churn ${churn.toFixed(1)}%`} 
                            />
                        }
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <KPICard 
                            title="Usuarios activos" 
                            value={last ? nfInt.format(last.activeUsers) : "--"} 
                        />
                        <KPICard 
                            title="Ingresos (ventana)" 
                            value={nfARS.format(totalRevenueWindow)} 
                        />
                        <KPICard 
                            title="Churn" 
                            value={last ? `${churn.toFixed(1)}%` : "--"} 
                            intent={severityToIntent(severity)} 
                        />
                    </div>

                    <LineChart 
                        labels={labels} 
                        values={values} 
                        title="Ingresos" 
                        formatter={(value) => nfARS.format(value)}
                    />
                </>
            )}
        </>
    )
}
