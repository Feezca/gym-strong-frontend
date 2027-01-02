import { cn } from "@/lib/utils";

export function StatusPill({ label, dot }: { label: string; dot: string }) {
    return (
        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
            <span aria-hidden className={cn("size-2 rounded-full", dot)} />
            {label}
        </span>
    );
}
