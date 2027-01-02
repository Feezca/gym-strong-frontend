"use client";

import { Sidebar, type SidebarItem } from "@/components/shared/Sidebar";
import {
    BellRing,
    IdCard,
    LayoutDashboard,
    Package,
    Tag,
    Users,
    Wallet,
} from "lucide-react";

const ITEMS: SidebarItem[] = [
    { href: "/admin/dashboard", label: "Inicio", icon: LayoutDashboard },
    { href: "/admin/members", label: "Socios", icon: Users },
    { href: "/admin/payments", label: "Pagos y caja", icon: Wallet },
    { label: "Planes", icon: Tag },
    { href: "/admin/staff", label: "Equipo", icon: IdCard },
    { href: "/admin/products", label: "Productos", icon: Package },
    { label: "Retención", icon: BellRing },
];

export function AdminNav({ userName }: { userName: string }) {
    return <Sidebar items={ITEMS} subtitle="Administración" userName={userName} />;
}
