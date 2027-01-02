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
import { getGyms } from "@/features/gyms/api";
import { PageHeader } from "@/components/shared/PageHeader";
import { formatCount, formatDate } from "@/features/gyms/format";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function GymsPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; page?: string }>;
}) {
    const params = await searchParams;
    const search = typeof params.q === "string" ? params.q : "";
    const page = Math.max(Number.parseInt(params.page ?? "", 10) || 0, 0);
    const gyms = await getGyms(search, page);

    const pageHref = (target: number) => ({
        query: { ...(search && { q: search }), page: target },
    });

    return (
        <>
            <PageHeader
                title="Gimnasios"
                subtitle={`${formatCount(gyms.totalElements)} ${
                    gyms.totalElements === 1 ? "gimnasio" : "gimnasios"
                }`}
            >
                <Button asChild className="h-12 rounded-full">
                    <Link href="/superadmin/gimnasios/nuevo">
                        <Plus aria-hidden />
                        Alta de gimnasio
                    </Link>
                </Button>
            </PageHeader>

            <section className="glass overflow-hidden rounded-3xl">
                <form className="flex gap-2 p-4" role="search">
                    <Input
                        name="q"
                        type="search"
                        defaultValue={search}
                        placeholder="Buscá por nombre del gimnasio"
                        aria-label="Buscar gimnasio"
                        className="h-12 max-w-md rounded-full px-4 dark:bg-white/10"
                    />
                    <Button type="submit" className="h-12 rounded-full">
                        Buscar
                    </Button>
                </form>

                {gyms.content.length === 0 ? (
                    <p className="p-6 text-sm text-muted-foreground">
                        {search
                            ? "Ningún gimnasio coincide con la búsqueda."
                            : "Todavía no hay gimnasios cargados."}
                    </p>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Gimnasio</TableHead>
                                <TableHead>Dueño</TableHead>
                                <TableHead>Plan</TableHead>
                                <TableHead>Socios activos</TableHead>
                                <TableHead>Alta</TableHead>
                                <TableHead className="text-right">Acción</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {gyms.content.map((gym) => (
                                <TableRow key={gym.id}>
                                    <TableCell className="font-semibold">{gym.name}</TableCell>
                                    <TableCell>{gym.ownerName}</TableCell>
                                    <TableCell>{gym.planName ?? "Sin plan"}</TableCell>
                                    <TableCell>{formatCount(gym.activeMembers)}</TableCell>
                                    <TableCell>{formatDate(gym.createdAt)}</TableCell>
                                    <TableCell className="text-right">
                                        <Link
                                            href={`/superadmin/gimnasios/${gym.id}`}
                                            className="inline-flex h-12 items-center font-medium hover:underline"
                                        >
                                            Ver detalle
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </section>

            {gyms.totalPages > 1 && (
                <nav className="flex items-center justify-end gap-4 text-sm">
                    {gyms.number > 0 && (
                        <Link href={pageHref(gyms.number - 1)}>Anterior</Link>
                    )}
                    <span>
                        Página {gyms.number + 1} de {gyms.totalPages}
                    </span>
                    {gyms.number + 1 < gyms.totalPages && (
                        <Link href={pageHref(gyms.number + 1)}>Siguiente</Link>
                    )}
                </nav>
            )}
        </>
    );
}
