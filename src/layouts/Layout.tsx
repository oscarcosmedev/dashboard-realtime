import type { ReactNode } from "react";

export default function Layout({children} : {children: ReactNode}) {
    return (
        <div className="min-h-dvh p-6">
            <header className="mb-6 flex items-center justify-between">
                <h1 className="text-xl font-semibold">Dashboard en tiempo real</h1>
                <span className="text-xs/relaxed text-slate-400">MVP · ARS</span>
            </header>
            <main className="space-y-6">{children}</main>
        </div>
    )
}
