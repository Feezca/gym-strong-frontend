export type PaymentStatus = "PAID" | "PENDING" | "OVERDUE";

export const PAYMENT_STATUS: Record<PaymentStatus, { label: string; dot: string }> = {
    PAID: { label: "Pagado", dot: "bg-emerald-400" },
    PENDING: { label: "Pendiente", dot: "bg-amber-400" },
    OVERDUE: { label: "Vencido", dot: "bg-red-400" },
};

const METHODS: Record<string, string> = {
    CASH: "Efectivo",
    TRANSFER: "Transferencia",
    CARD: "Tarjeta",
};

export function paymentMethod(method: string | null): string {
    return method ? (METHODS[method] ?? method) : "—";
}
