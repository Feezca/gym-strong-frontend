import { cn } from "@/lib/utils";

function monthLabel(month: string) {
    const [year, number] = month.split("-").map(Number);
    return new Date(year, number - 1).toLocaleDateString("es-AR", { month: "short" });
}

export function SignupsChart({ data }: { data: { month: string; gyms: number }[] }) {
    const max = Math.max(...data.map((d) => d.gyms), 1);

    return (
        <ul className="flex h-64 items-stretch gap-3">
            {data.map((d, index) => (
                <li key={d.month} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex w-full flex-1 flex-col items-center justify-end gap-2">
                        <span className="text-xs tabular-nums">{d.gyms}</span>
                        <div
                            aria-hidden
                            className={cn(
                                "w-full max-w-12 rounded-t-lg border",
                                index === data.length - 1 && "bg-primary",
                            )}
                            style={{ height: `${(d.gyms / max) * 85}%` }}
                        />
                    </div>
                    <span className="text-xs text-muted-foreground">
                        {monthLabel(d.month)}
                    </span>
                </li>
            ))}
        </ul>
    );
}
