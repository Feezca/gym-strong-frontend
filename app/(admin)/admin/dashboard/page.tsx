import { BarChart } from "@/components/shared/BarChart";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatCard } from "@/components/shared/StatCard";
import { Button } from "@/components/ui/button";
import { getAdminDashboard } from "@/features/dashboard/api";
import { RecentPayments } from "@/features/dashboard/components/RecentPayments";
import { formatCompactPrice, formatCount, formatMonth, formatPrice } from "@/lib/format";
import { Banknote, Receipt, UserPlus, Users } from "lucide-react";
import Link from "next/link";

function revenueHint(current: number, previous: number) {
    if (previous === 0) return "Sin cobros el mes anterior";
    const change = ((current - previous) / previous) * 100;
    const sign = change > 0 ? "+" : "";
    return `${sign}${change.toLocaleString("es-AR", { maximumFractionDigits: 1 })}% vs. mes anterior`;
}

export default async function AdminDashboardPage() {
    const data = await getAdminDashboard();

    return (
        <>
            <PageHeader title="Inicio" subtitle={data.gymName ?? "Resumen del mes"}>
                <div className="flex flex-wrap gap-2">
                    <Button asChild variant="ghost" className="h-12 rounded-full border border-white/20 bg-white/15 px-4 hover:bg-white/25">
                        <Link href="/admin/members/new">
                            <UserPlus aria-hidden />
                            Nuevo socio
                        </Link>
                    </Button>
                    <Button asChild className="h-12 rounded-full">
                        <Link href="/admin/payments/new">
                            <Banknote aria-hidden />
                            Cobrar cuota
                        </Link>
                    </Button>
                </div>
            </PageHeader>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    label="Recaudado este mes"
                    value={formatPrice(data.revenueThisMonth)}
                    hint={revenueHint(data.revenueThisMonth, data.revenuePreviousMonth)}
                    icon={Banknote}
                />
                <StatCard
                    label="Deuda total"
                    value={formatPrice(data.debtTotal)}
                    hint={`${formatCount(data.debtCount)} ${data.debtCount === 1 ? "pago pendiente o vencido" : "pagos pendientes o vencidos"}`}
                    icon={Receipt}
                />
                <StatCard
                    label="Socios activos"
                    value={formatCount(data.activeMembers)}
                    hint="Con membresía activa"
                    icon={Users}
                />
                <StatCard
                    label="Socios nuevos"
                    value={formatCount(data.newMembersThisMonth)}
                    hint="Altas de este mes"
                    icon={UserPlus}
                />
            </div>

            <div className="grid gap-4 xl:grid-cols-[3fr_2fr]">
                <section className="glass flex flex-col gap-6 rounded-3xl p-6">
                    <div>
                        <h2 className="text-lg font-semibold">Ingresos por mes</h2>
                        <p className="text-sm text-muted-foreground">Pagos cobrados en los últimos 6 meses</p>
                    </div>
                    <BarChart
                        data={data.revenueByMonth.map((m) => ({
                            label: formatMonth(m.month),
                            value: m.amount,
                            display: formatCompactPrice(m.amount),
                        }))}
                    />
                </section>
                <RecentPayments payments={data.recentPayments} />
            </div>
        </>
    );
}
