import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { formatCount, formatMonth, formatPrice } from "@/lib/format";
import { getOverview } from "@/features/platform/api";
import { BarChart } from "@/components/shared/BarChart";
import { StatCard } from "@/components/shared/StatCard";
import { Banknote, CircleAlert, Plus, Store, UserPlus } from "lucide-react";
import Link from "next/link";

export default async function OverviewPage() {
    const overview = await getOverview();

    return (
        <>
            <PageHeader title="Resumen de plataforma" subtitle="Métricas de GymApp">
                <Button asChild className="h-12 rounded-full">
                    <Link href="/superadmin/gimnasios/nuevo">
                        <Plus aria-hidden />
                        Alta de gimnasio
                    </Link>
                </Button>
            </PageHeader>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    label="Gimnasios"
                    value={formatCount(overview.gyms)}
                    hint={`${formatCount(overview.activeMembers)} socios activos`}
                    icon={Store}
                />
                <StatCard
                    label="Ingreso mensual"
                    value={formatPrice(overview.monthlyRevenue)}
                    hint="Según los planes asignados"
                    icon={Banknote}
                />
                <StatCard
                    label="Altas del mes"
                    value={formatCount(overview.newGymsThisMonth)}
                    hint="Gimnasios nuevos"
                    icon={UserPlus}
                />
                <StatCard
                    label="Sin plan asignado"
                    value={formatCount(overview.gymsWithoutPlan)}
                    hint="No suman al ingreso mensual"
                    icon={CircleAlert}
                />
            </div>

            {overview.unreadableGyms > 0 && (
                <p role="alert" className="glass rounded-2xl p-4 text-sm">
                    No pudimos leer los datos de {formatCount(overview.unreadableGyms)}{" "}
                    {overview.unreadableGyms === 1 ? "gimnasio" : "gimnasios"}: los
                    totales de socios están incompletos.
                </p>
            )}

            <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
                <section className="glass flex flex-col gap-6 rounded-3xl p-6">
                    <div>
                        <h2 className="text-lg font-semibold">Altas de gimnasios</h2>
                        <p className="text-sm text-muted-foreground">Últimos 6 meses</p>
                    </div>
                    <BarChart
                        data={overview.signups.map((s) => ({
                            label: formatMonth(s.month),
                            value: s.gyms,
                            display: formatCount(s.gyms),
                        }))}
                    />
                </section>

                <section className="glass flex flex-col gap-4 rounded-3xl p-6">
                    <div>
                        <h2 className="text-lg font-semibold">Cerca del límite de socios</h2>
                        <p className="text-sm text-muted-foreground">
                            Gimnasios que usan el 90% o más de su plan
                        </p>
                    </div>
                    {overview.nearLimit.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            Ningún gimnasio está cerca del límite.
                        </p>
                    ) : (
                        <ul className="flex flex-col gap-2">
                            {overview.nearLimit.map((gym) => (
                                <li key={gym.gymId}>
                                    <Link
                                        href={`/superadmin/gimnasios/${gym.gymId}`}
                                        className="flex items-center justify-between gap-4 rounded-2xl border p-4 hover:bg-white/10"
                                    >
                                        <span>
                                            <span className="block text-sm font-semibold">{gym.name}</span>
                                            <span className="text-sm text-muted-foreground">{gym.planName}</span>
                                        </span>
                                        <span className="text-sm tabular-nums">
                                            {formatCount(gym.activeMembers)} / {formatCount(gym.maxMembers)}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </>
    );
}
