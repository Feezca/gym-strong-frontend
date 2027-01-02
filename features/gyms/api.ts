import { superAdminGet } from "@/lib/super-admin-api";
import type { Gym, Page } from "./types";

export function getGyms(search: string, page: number) {
    const query = new URLSearchParams({ search, page: String(page) });
    return superAdminGet<Page<Gym>>(`/gyms?${query}`);
}

export function getGym(id: number) {
    return superAdminGet<Gym>(`/gyms/${id}`);
}
