import type { Handler } from "@netlify/functions"
let revenue = 500,
    activeUsers = 120,
    churnPct = 2.5

export const handler: Handler = async () => {
    revenue = Math.max(100, revenue + (Math.random() - 0.5) * 40)
    activeUsers = Math.max(10, activeUsers + Math.round((Math.random() - 0.5) * 12))
    const spike = Math.random() < 0.08 ? Math.random() * 4 : 0
    churnPct = Math.min(12, Math.max(0.5, churnPct + (Math.random() - 0.5) * 0.6 + spike))
    return {
        statusCode: 200,
        headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
        },
        body: JSON.stringify({
            point: {
                ts: Date.now(),
                activeUsers: activeUsers,
                revenue: +revenue.toFixed(2),
                churnPct: +churnPct.toFixed(2),
            },
        }),
    }
}
