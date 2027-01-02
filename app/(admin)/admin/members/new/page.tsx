import { PageHeader } from "@/components/shared/PageHeader";
import { getTrainers } from "@/features/members/api";
import { MemberForm } from "@/features/members/components/MemberForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function NewMemberPage() {
    const trainers = await getTrainers();
    const today = new Date().toLocaleDateString("en-CA", {
        timeZone: "America/Argentina/Buenos_Aires",
    });

    return (
        <>
            <Link href="/admin/members" className="flex h-12 items-center gap-2 self-start text-sm">
                <ArrowLeft className="size-4" aria-hidden />
                Volver a Socios
            </Link>
            <section className="glass flex w-full max-w-2xl flex-col gap-6 rounded-3xl p-6">
                <PageHeader title="Nuevo socio" />
                <MemberForm trainers={trainers} today={today} />
            </section>
        </>
    );
}
