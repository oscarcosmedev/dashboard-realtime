export type Intent = "default" | "warn" | "critical";

export function KPICard({ title, value, intent = "default" }: { title: string; value: string; intent?: Intent }) {
    const map = { default: "border-slate-700", warn: "border-amber-500", critical: "border-red-600" } as const;
    return (
        <div className={`rounded-2xl border p-4 bg-[color:rgb(2_6_23)] ${map[intent]}`}>
            <div className="text-slate-300 text-sm">{title}</div>
            <div className="mt-1 text-3xl font-semibold text-white">{value}</div>
        </div>
    );
}
