import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { formatCount, formatPrice } from "@/features/gyms/format";
import { getPlans } from "@/features/plans/api";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function PlansPage() {
    const plans = await getPlans();

    return (
        <>
            <PageHeader
                title="Planes y precios SaaS"
                subtitle="Configurá precios mensuales en ARS y límites de socios por gimnasio"
            >
                <Button asChild className="h-12 rounded-full">
                    <Link href="/superadmin/planes/nuevo">
                        <Plus aria-hidden />
                        Crear plan
                    </Link>
                </Button>
            </PageHeader>

            {plans.length === 0 ? (
                <p className="glass rounded-3xl p-6 text-sm">
                    Todavía no hay planes. Creá el primero para asignárselo a los gimnasios.
                </p>
            ) : (
                <ul className="grid gap-4 lg:grid-cols-2">
                    {plans.map((plan) => (
                        <li key={plan.id} className="glass flex flex-col gap-4 rounded-3xl p-6">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h2 className="font-semibold">{plan.name}</h2>
                                    {plan.description && (
                                        <p className="text-sm text-muted-foreground">{plan.description}</p>
                                    )}
                                </div>
                                <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                                    {formatCount(plan.gymCount)} {plan.gymCount === 1 ? "gimnasio" : "gimnasios"}
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                <span className="text-2xl font-bold tabular-nums text-foreground">
                                    {formatPrice(plan.monthlyPrice)}
                                </span>{" "}
                                / mes
                            </p>
                            <p className="text-sm text-muted-foreground">
                                {plan.maxMembers
                                    ? `Límite: hasta ${formatCount(plan.maxMembers)} socios activos`
                                    : "Límite: socios ilimitados"}
                            </p>
                            <div className="mt-auto flex justify-end border-t pt-4">
                                <Button asChild variant="ghost" className="h-12 rounded-full border border-white/20 bg-white/15 px-4 hover:bg-white/25">
                                    <Link href={`/superadmin/planes/${plan.id}`}>Editar plan</Link>
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}
