import { http, HttpResponse } from "msw"

let revenue = 500,
    users = 120,
    churn = 2.5;

export const handlers = [
    http.get("/.netlify/functions/metrics", () => {
        revenue = Math.max(100, revenue + (Math.random() - 0.5) * 40)
        users = Math.max(10, users + Math.round((Math.random() - 0.5) * 12))
        
        const spike = Math.random() < 0.08 ? Math.random() * 4 : 0

        churn = Math.min(
            12,
            Math.max(0.5, churn + (Math.random() - 0.5) * 0.6 + spike)
        )

        return HttpResponse.json(
            {
                point: {
                    ts: Date.now(),
                    activeUsers: users,
                    revenue: +revenue.toFixed(2),
                    churnPct: +churn.toFixed(2),
                },
            },
            { headers: { "Cache-Control": "no-store" } }
        )
    })
];
