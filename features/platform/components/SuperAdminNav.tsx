"use client";

import { Sidebar, type SidebarItem } from "@/components/shared/Sidebar";
import { Bot, ChartColumn, Layers, Store } from "lucide-react";

const ITEMS: SidebarItem[] = [
    { href: "/superadmin", label: "Resumen", icon: ChartColumn, exact: true },
    { href: "/superadmin/gimnasios", label: "Gimnasios", icon: Store },
    { href: "/superadmin/planes", label: "Planes SaaS", icon: Layers },
    { label: "Agente IA", icon: Bot },
];

export function SuperAdminNav({ userName }: { userName: string }) {
    return <Sidebar items={ITEMS} subtitle="Superadmin · Plataforma" userName={userName} />;
}
