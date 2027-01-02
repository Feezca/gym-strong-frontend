import { cn } from "@/lib/utils";

export function Initials({ name, className }: { name: string; className?: string }) {
    return (
        <span
            aria-hidden
            className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold",
                className,
            )}
        >
            {name.split(/\s+/).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join("")}
        </span>
    );
}
