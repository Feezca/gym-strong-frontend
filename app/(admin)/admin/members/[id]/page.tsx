import { StatusPill } from "@/components/shared/StatusPill";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { getMemberProfile } from "@/features/members/api";
import { Initials } from "@/features/members/components/Initials";
import { MEMBER_STATE, memberState, membershipLabel } from "@/features/members/format";
import { formatDate, formatPrice } from "@/lib/format";
import { PAYMENT_STATUS, paymentMethod } from "@/lib/payments";
import { ArrowLeft, Banknote } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function MemberProfilePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    if (!/^\d+$/.test(id)) notFound();
    const { member, payments } = await getMemberProfile(Number(id));

    const data = [
        { label: "Correo", value: member.email },
        { label: "Teléfono", value: member.phone || "—" },
        { label: "Profe asignado", value: member.trainerName ?? "Sin asignar" },
        { label: "Alta", value: formatDate(member.joinDate) },
    ];

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <Link href="/admin/members" className="flex h-12 items-center gap-2 text-sm">
                    <ArrowLeft className="size-4" aria-hidden />
                    Volver a Socios
                </Link>
                <Button asChild className="h-12 rounded-full">
                    <Link href="/admin/payments/new">
                        <Banknote aria-hidden />
                        Cobrar cuota
                    </Link>
                </Button>
            </div>

            <section className="glass flex flex-wrap items-center gap-4 rounded-3xl p-6">
                <Initials name={member.name} className="size-16 text-lg" />
                <div className="mr-auto flex flex-wrap items-center gap-3">
                    <h1 className="text-xl font-bold tracking-tight">{member.name}</h1>
                    <StatusPill {...MEMBER_STATE[memberState(member)]} />
                </div>
                <dl className="flex gap-6">
                    <div>
                        <dt className="text-xs text-muted-foreground">Deuda actual</dt>
                        <dd className="text-xl font-bold tabular-nums">{formatPrice(member.debt)}</dd>
                    </div>
                    <div>
                        <dt className="text-xs text-muted-foreground">Plan vigente</dt>
                        <dd className="font-semibold">{membershipLabel(member.membershipType)}</dd>
                    </div>
                </dl>
            </section>

            <div className="grid items-start gap-4 lg:grid-cols-[2fr_3fr]">
                <section className="glass rounded-3xl p-6">
                    <div className="flex items-center justify-between">
                        <h2 className="font-semibold">Datos del socio</h2>
                        <Link href={`/admin/members/${member.id}/editar`} className="flex h-12 items-center text-sm font-medium hover:underline">
                            Editar
                        </Link>
                    </div>
                    <dl className="grid gap-4 border-t pt-4 sm:grid-cols-2">
                        {data.map((item) => (
                            <div key={item.label} className="min-w-0">
                                <dt className="text-xs text-muted-foreground">{item.label}</dt>
                                <dd className="break-words text-sm">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="glass overflow-hidden rounded-3xl">
                    <h2 className="p-6 font-semibold">Historial de pagos</h2>
                    {payments.length === 0 ? (
                        <p className="border-t p-6 text-sm">Todavía no tiene pagos registrados.</p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Fecha</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead>Medio</TableHead>
                                    <TableHead className="text-right">Monto</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {payments.map((payment) => (
                                    <TableRow key={payment.id}>
                                        <TableCell>{formatDate(payment.date)}</TableCell>
                                        <TableCell>
                                            <StatusPill {...PAYMENT_STATUS[payment.status]} />
                                        </TableCell>
                                        <TableCell>{paymentMethod(payment.method)}</TableCell>
                                        <TableCell className="text-right tabular-nums">
                                            {formatPrice(payment.amount)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </section>
            </div>
        </>
    );
}
