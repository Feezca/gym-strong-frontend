import { adminGet } from "@/lib/admin-api";
import type { AdminDashboard } from "./types";

export function getAdminDashboard() {
    return adminGet<AdminDashboard>("/api/admin/dashboard");
}
