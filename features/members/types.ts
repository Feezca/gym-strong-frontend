import type { PaymentStatus } from "@/lib/payments";

export type MemberStatus = "ACTIVE" | "INACTIVE";
export type MemberState = "AL_DIA" | "CON_DEUDA" | "INACTIVO";

export interface Member {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    membershipType: string | null;
    joinDate: string;
    status: MemberStatus;
    trainerId: number | null;
    trainerName: string | null;
    /** Suma de pagos pendientes y vencidos. */
    debt: number;
}

export interface MemberProfile {
    member: Member;
    payments: {
        id: number;
        amount: number;
        date: string;
        status: PaymentStatus;
        method: string | null;
    }[];
}

export interface Trainer {
    id: number;
    name: string;
}

export type MemberField =
    | "name"
    | "email"
    | "phone"
    | "membershipType"
    | "joinDate"
    | "status"
    | "trainerId";

export interface MemberFormState {
    error?: string;
    fieldErrors?: Partial<Record<MemberField, string[]>>;
    values?: Record<MemberField, string>;
}
