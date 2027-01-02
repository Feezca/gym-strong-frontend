import { cn } from "@/lib/utils";

export interface Bar {
    label: string;
    value: number;
    /** Texto sobre la barra. */
    display: string;
}

/** Barras simples; la última (el período actual) va destacada. */
export function BarChart({ data }: { data: Bar[] }) {
    const max = Math.max(...data.map((d) => d.value), 1);

    return (
        <ul className="flex h-64 items-stretch gap-3">
            {data.map((d, index) => (
                <li key={d.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                    <div className="flex w-full flex-1 flex-col items-center justify-end gap-2">
                        <span className="text-xs tabular-nums">{d.display}</span>
                        <div
                            aria-hidden
                            className={cn(
                                "w-full max-w-12 rounded-t-lg border",
                                index === data.length - 1 && "bg-primary",
                            )}
                            style={{ height: `${(d.value / max) * 85}%` }}
                        />
                    </div>
                    <span className="text-xs text-muted-foreground">{d.label}</span>
                </li>
            ))}
        </ul>
    );
}
