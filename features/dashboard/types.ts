import type { PaymentStatus } from "@/lib/payments";

export interface AdminDashboard {
    gymName: string | null;
    revenueThisMonth: number;
    revenuePreviousMonth: number;
    debtTotal: number;
    debtCount: number;
    activeMembers: number;
    newMembersThisMonth: number;
    revenueByMonth: { month: string; amount: number }[];
    recentPayments: {
        id: number;
        memberName: string;
        amount: number;
        date: string;
        status: PaymentStatus;
        method: string | null;
    }[];
}
