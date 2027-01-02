import { PageHeader } from "@/components/shared/PageHeader";
import { getPlans } from "@/features/plans/api";
import { PlanForm } from "@/features/plans/components/PlanForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EditPlanPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const plan = (await getPlans()).find((p) => String(p.id) === id);
    if (!plan) notFound();

    return (
        <>
            <Link href="/superadmin/planes" className="flex h-12 items-center gap-2 self-start text-sm">
                <ArrowLeft className="size-4" aria-hidden />
                Volver a Planes
            </Link>
            <section className="glass flex w-full max-w-lg flex-col gap-6 rounded-3xl p-6">
                <PageHeader title="Editar plan" subtitle={plan.name} />
                <PlanForm plan={plan} />
            </section>
        </>
    );
}
