import type { Page } from "@/features/gyms/types";
import { adminGet } from "@/lib/admin-api";
import type { Member, MemberProfile, Trainer } from "./types";

export function getMembers(filters: {
    search: string;
    state: string;
    trainerId: string;
    page: number;
}) {
    const query = new URLSearchParams({
        search: filters.search,
        page: String(filters.page),
    });
    if (filters.state) query.set("state", filters.state);
    if (filters.trainerId) query.set("trainerId", filters.trainerId);
    return adminGet<Page<Member>>(`/api/admin/member-directory?${query}`);
}

export function getMemberProfile(id: number) {
    return adminGet<MemberProfile>(`/api/admin/member-directory/${id}`);
}

export function getTrainers() {
    return adminGet<Trainer[]>("/api/admin/staff");
}
