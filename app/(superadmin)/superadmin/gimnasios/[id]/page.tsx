import { getGym } from "@/features/gyms/api";
import { PageHeader } from "@/components/shared/PageHeader";
import { formatCount, formatDate } from "@/features/gyms/format";
import { getPlans } from "@/features/plans/api";
import { AssignPlanForm } from "@/features/plans/components/AssignPlanForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function GymDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    if (!/^\d+$/.test(id)) notFound();
    const [gym, plans] = await Promise.all([getGym(Number(id)), getPlans()]);

    const stats = [
        {
            label: "Socios activos",
            value: gym.maxMembers
                ? `${formatCount(gym.activeMembers)} / ${formatCount(gym.maxMembers)}`
                : formatCount(gym.activeMembers),
        },
        { label: "Profes", value: formatCount(gym.trainers) },
        { label: "Alta", value: formatDate(gym.createdAt) },
    ];

    return (
        <>
            <Link
                href="/superadmin/gimnasios"
                className="flex h-12 items-center gap-2 self-start text-sm"
            >
                <ArrowLeft className="size-4" aria-hidden />
                Volver a Gimnasios
            </Link>

            <section className="glass rounded-3xl p-6">
                <PageHeader
                    title={gym.name}
                    subtitle={`Dueño: ${gym.ownerName} · ${gym.ownerEmail}`}
                />
            </section>

            <dl className="grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                    <div key={stat.label} className="glass rounded-3xl p-6">
                        <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                        <dd className="text-2xl font-bold tabular-nums">{stat.value}</dd>
                    </div>
                ))}
            </dl>

            <section className="glass rounded-3xl p-6">
                <AssignPlanForm gymId={gym.id} planId={gym.planId} plans={plans} />
            </section>
        </>
    );
}
