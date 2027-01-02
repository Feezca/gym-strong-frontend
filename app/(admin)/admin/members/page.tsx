import { PageHeader } from "@/components/shared/PageHeader";
import { StatusPill } from "@/components/shared/StatusPill";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { getMembers, getTrainers } from "@/features/members/api";
import { Initials } from "@/features/members/components/Initials";
import { MEMBER_STATE, memberState, membershipLabel } from "@/features/members/format";
import { formatCount, formatPrice } from "@/lib/format";
import { UserPlus } from "lucide-react";
import Link from "next/link";

const SELECT_CLASS =
    "h-12 rounded-full border border-input bg-popover px-4 text-sm text-popover-foreground";

export default async function MembersPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; state?: string; trainer?: string; page?: string }>;
}) {
    const params = await searchParams;
    const search = typeof params.q === "string" ? params.q : "";
    const state = params.state && params.state in MEMBER_STATE ? params.state : "";
    const trainer = /^\d+$/.test(params.trainer ?? "") ? params.trainer! : "";
    const page = Math.max(Number.parseInt(params.page ?? "", 10) || 0, 0);

    const [members, trainers] = await Promise.all([
        getMembers({ search, state, trainerId: trainer, page }),
        getTrainers(),
    ]);
    const filtered = Boolean(search || state || trainer);

    const pageHref = (target: number) => ({
        query: {
            ...(search && { q: search }),
            ...(state && { state }),
            ...(trainer && { trainer }),
            page: target,
        },
    });

    return (
        <>
            <PageHeader
                title="Socios"
                subtitle={`${formatCount(members.totalElements)} ${
                    members.totalElements === 1 ? "socio" : "socios"
                }`}
            >
                <Button asChild className="h-12 rounded-full">
                    <Link href="/admin/members/new">
                        <UserPlus aria-hidden />
                        Nuevo socio
                    </Link>
                </Button>
            </PageHeader>

            <section className="glass overflow-hidden rounded-3xl">
                <form className="flex flex-wrap gap-2 p-4" role="search">
                    <Input
                        name="q"
                        type="search"
                        defaultValue={search}
                        placeholder="Buscá por nombre o correo"
                        aria-label="Buscar socio"
                        className="h-12 min-w-56 flex-1 rounded-full px-4 dark:bg-white/10"
                    />
                    <select name="state" defaultValue={state} aria-label="Estado" className={SELECT_CLASS}>
                        <option value="">Todos los estados</option>
                        {Object.entries(MEMBER_STATE).map(([value, { label }]) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>
                    <select name="trainer" defaultValue={trainer} aria-label="Profe" className={SELECT_CLASS}>
                        <option value="">Todos los profes</option>
                        {trainers.map((t) => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                    </select>
                    <Button type="submit" className="h-12 rounded-full">Filtrar</Button>
                </form>

                {members.content.length === 0 ? (
                    <p className="border-t p-6 text-sm">
                        {filtered
                            ? "Ningún socio coincide con la búsqueda."
                            : "Todavía no hay socios."}
                    </p>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Socio</TableHead>
                                <TableHead>Estado</TableHead>
                                <TableHead>Plan</TableHead>
                                <TableHead>Profe asignado</TableHead>
                                <TableHead className="text-right">Acción</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {members.content.map((member) => (
                                <TableRow key={member.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Initials name={member.name} />
                                            <div>
                                                <p className="font-semibold">{member.name}</p>
                                                <p className="text-muted-foreground">{member.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <StatusPill {...MEMBER_STATE[memberState(member)]} />
                                    </TableCell>
                                    <TableCell>
                                        <p>{membershipLabel(member.membershipType)}</p>
                                        {member.debt > 0 && (
                                            <p className="text-muted-foreground">Debe {formatPrice(member.debt)}</p>
                                        )}
                                    </TableCell>
                                    <TableCell>{member.trainerName ?? "Sin asignar"}</TableCell>
                                    <TableCell className="text-right">
                                        <Link
                                            href={`/admin/members/${member.id}`}
                                            className="inline-flex h-12 items-center font-medium hover:underline"
                                        >
                                            Ver perfil
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </section>

            {members.totalPages > 1 && (
                <nav className="flex items-center justify-end gap-4 text-sm">
                    {members.number > 0 && <Link href={pageHref(members.number - 1)}>Anterior</Link>}
                    <span>Página {members.number + 1} de {members.totalPages}</span>
                    {members.number + 1 < members.totalPages && (
                        <Link href={pageHref(members.number + 1)}>Siguiente</Link>
                    )}
                </nav>
            )}
        </>
    );
}
