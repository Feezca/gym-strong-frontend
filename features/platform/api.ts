import { superAdminGet } from "@/lib/super-admin-api";
import type { PlatformOverview } from "./types";

export function getOverview() {
    return superAdminGet<PlatformOverview>("/overview");
}
