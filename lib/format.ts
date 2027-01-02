/** `createdAt` llega sin zona horaria: se toma la fecha tal como está (dd/mm/yyyy). */
export function formatDate(value: string | null): string {
    if (!value) return "—";
    const [year, month, day] = value.slice(0, 10).split("-");
    return `${day}/${month}/${year}`;
}

export function formatCount(value: number | null): string {
    return value === null ? "—" : value.toLocaleString("es-AR");
}

export function formatPrice(value: number): string {
    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(value);
}

/** "2027-01" → "ene". */
export function formatMonth(month: string): string {
    const [year, number] = month.split("-").map(Number);
    return new Date(year, number - 1).toLocaleDateString("es-AR", { month: "short" });
}

/** Importe corto para gráficos: $ 1,2 M. */
export function formatCompactPrice(value: number): string {
    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        notation: "compact",
        maximumFractionDigits: 1,
    }).format(value);
}
