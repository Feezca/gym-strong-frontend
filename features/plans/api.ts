import { superAdminGet } from "@/lib/super-admin-api";
import type { SaasPlan } from "./types";

export function getPlans() {
    return superAdminGet<SaasPlan[]>("/plans");
}
