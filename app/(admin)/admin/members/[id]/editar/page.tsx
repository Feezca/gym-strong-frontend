import { PageHeader } from "@/components/shared/PageHeader";
import { getMemberProfile, getTrainers } from "@/features/members/api";
import { MemberForm } from "@/features/members/components/MemberForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EditMemberPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    if (!/^\d+$/.test(id)) notFound();
    const [{ member }, trainers] = await Promise.all([
        getMemberProfile(Number(id)),
        getTrainers(),
    ]);

    return (
        <>
            <Link href={`/admin/members/${member.id}`} className="flex h-12 items-center gap-2 self-start text-sm">
                <ArrowLeft className="size-4" aria-hidden />
                Volver al perfil
            </Link>
            <section className="glass flex w-full max-w-2xl flex-col gap-6 rounded-3xl p-6">
                <PageHeader title="Editar socio" subtitle={member.name} />
                <MemberForm member={member} trainers={trainers} today={member.joinDate} />
            </section>
        </>
    );
}
