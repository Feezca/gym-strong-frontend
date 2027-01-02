import type { Member, MemberState } from "./types";

export const MEMBER_STATE: Record<MemberState, { label: string; dot: string }> = {
    AL_DIA: { label: "Al día", dot: "bg-emerald-400" },
    CON_DEUDA: { label: "Con deuda", dot: "bg-red-400" },
    INACTIVO: { label: "Inactivo", dot: "bg-white/50" },
};

export function memberState(member: Member): MemberState {
    if (member.status === "INACTIVE") return "INACTIVO";
    return member.debt > 0 ? "CON_DEUDA" : "AL_DIA";
}

export const MEMBERSHIPS: Record<string, string> = {
    basic: "Básica",
    premium: "Premium",
    vip: "VIP",
};

export function membershipLabel(type: string | null): string {
    return type ? (MEMBERSHIPS[type] ?? type) : "Sin plan";
}
