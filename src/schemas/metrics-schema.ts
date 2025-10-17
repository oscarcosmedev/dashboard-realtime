import { z } from "zod"

export const MetricPointSchema = z.object({
    ts: z.number().int(),
    activeUsers: z.number().nonnegative(),
    revenue: z.number().nonnegative(),
    churnPct: z.number().min(0).max(100),
})

export const SettingsSchema = z.object({
    intervalMs: z.number().min(3000).max(30000).default(5000), // Intervalo de polling
    currency: z.literal("ARS").default("ARS"), //Modena
    rangeMinutes: z.enum(["15", "60", "1440"]).default("15"), //Ventana de tiempo
    thresholds: z.object({ // Umbrales de alerta - churn
        churnWarn: z.number().min(0).max(100).default(3),
        churnCritical: z.number().min(0).max(100).default(5),
    }).default({
        churnWarn: 3,
        churnCritical: 5,
    }),
})

export const ApiPayloadSchema = z.object({ point: MetricPointSchema })
export type MetricPoint = z.infer<typeof MetricPointSchema>
export type Settings = z.infer<typeof SettingsSchema>
