"use client";

import { cn } from "@/lib/utils";
import { Dumbbell, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface SidebarItem {
    /** Sin `href`, el acceso se muestra deshabilitado como "Pronto". */
    href?: string;
    label: string;
    icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
    /** Activo solo en la ruta exacta (para la raíz de un área). */
    exact?: boolean;
}

const ITEM_CLASS = "flex h-12 items-center gap-2 rounded-full px-4 text-sm font-medium";

function initials(name: string) {
    return name
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");
}

export function Sidebar({
    items,
    subtitle,
    userName,
}: {
    items: SidebarItem[];
    subtitle: string;
    userName: string;
}) {
    const pathname = usePathname();

    return (
        <aside className="glass flex flex-wrap items-center gap-4 p-4 md:sticky md:top-0 md:h-dvh md:w-64 md:shrink-0 md:flex-col md:flex-nowrap md:items-stretch md:overflow-y-auto">
            <div className="flex items-center gap-3">
                <span className="glass flex size-10 items-center justify-center rounded-full">
                    <Dumbbell className="size-5" aria-hidden />
                </span>
                <div>
                    <p className="font-semibold leading-tight">GymApp</p>
                    <p className="text-xs text-muted-foreground">{subtitle}</p>
                </div>
            </div>

            <nav className="order-last flex w-full flex-wrap gap-2 md:order-none md:mt-4 md:flex-col">
                {items.map(({ href, label, icon: Icon, exact }) => {
                    if (!href) {
                        return (
                            <span
                                key={label}
                                aria-disabled="true"
                                className={cn(ITEM_CLASS, "text-muted-foreground")}
                            >
                                <Icon className="size-4" aria-hidden />
                                {label}
                                <span className="ml-auto rounded-full border px-2 py-0.5 text-xs">
                                    Pronto
                                </span>
                            </span>
                        );
                    }
                    const active = exact ? pathname === href : pathname.startsWith(href);
                    return (
                        <Link
                            key={label}
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                                ITEM_CLASS,
                                active
                                    ? "bg-primary text-primary-foreground"
                                    : "hover:bg-white/10",
                            )}
                        >
                            <Icon className="size-4" aria-hidden />
                            {label}
                        </Link>
                    );
                })}
            </nav>

            <div className="ml-auto flex items-center gap-3 md:ml-0 md:mt-auto">
                <span
                    aria-hidden
                    className="glass hidden size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold md:flex"
                >
                    {initials(userName)}
                </span>
                <p className="hidden min-w-0 flex-1 truncate text-sm md:block">{userName}</p>
                <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    aria-label="Cerrar sesión"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-white/10"
                >
                    <LogOut className="size-4" aria-hidden />
                </button>
            </div>
        </aside>
    );
}
