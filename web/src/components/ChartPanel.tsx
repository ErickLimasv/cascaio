import type { ReactNode } from "react";

function ChartPanel({ title, empty, children }: { title: string; empty: boolean; children: ReactNode }) {
    return (
        <section className="min-w-0 rounded-2xl bg-card p-4 sm:p-6">
            <h3 className="mb-4 text-base font-semibold tracking-tight sm:text-lg">{title}</h3>
            {empty ? <p className="grid h-48 place-items-center text-sm text-muted-foreground">Sem lançamentos neste ano</p> : children}
        </section>
    );
}

export default ChartPanel;
