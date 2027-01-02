import { StatusPill } from "@/components/shared/StatusPill";
import { formatDate, formatPrice } from "@/lib/format";
import { PAYMENT_STATUS, paymentMethod } from "@/lib/payments";
import Link from "next/link";
import type { AdminDashboard } from "../types";

export function RecentPayments({
    payments,
}: {
    payments: AdminDashboard["recentPayments"];
}) {
    return (
        <section className="glass flex flex-col rounded-3xl p-6">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h2 className="text-lg font-semibold">Últimos movimientos</h2>
                    <p className="text-sm text-muted-foreground">Cuotas recientes</p>
                </div>
                <Link href="/admin/payments" className="flex h-12 items-center text-sm font-medium hover:underline">
                    Ver todos
                </Link>
            </div>

            {payments.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">Todavía no hay pagos registrados.</p>
            ) : (
                <ul className="mt-2 divide-y">
                    {payments.map((payment) => {
                        return (
                            <li key={payment.id} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 py-3">
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">{payment.memberName}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {formatDate(payment.date)}
                                        {payment.method && ` · ${paymentMethod(payment.method)}`}
                                    </p>
                                </div>
                                <StatusPill {...PAYMENT_STATUS[payment.status]} />
                                <span className="text-right text-sm tabular-nums">
                                    {formatPrice(payment.amount)}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}
