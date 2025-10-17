export type Severity = "ok" | "warn" | "critical"

export function AlertBadge({ text, severity }: { text: string, severity: Severity }) {
    const base = "inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border";
    const map = {
        ok: "bg-emerald-600/20 text-emerald-300 border-emerald-700/50",
        warn: "bg-amber-600/20 text-amber-300 border-amber-700/50",
        critical: "bg-red-600/20 text-red-300 border-red-700/50",
    } as const;
    return <span className={`${base} ${map[severity]}`} aria-live="polite">{text}</span>;
}
