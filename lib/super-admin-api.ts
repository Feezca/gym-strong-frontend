import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";

const API_URL = process.env.API_URL || "http://localhost:8080";

/** Llamada autenticada a `/api/super-admin`. Solo para código de servidor. */
export async function superAdminFetch(path: string, init?: RequestInit) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "SUPERADMIN") redirect("/login");

    return fetch(`${API_URL}/api/super-admin${path}`, {
        ...init,
        cache: "no-store",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
        },
    });
}

export async function superAdminGet<T>(path: string): Promise<T> {
    const response = await superAdminFetch(path);
    // El token vence y todavía no se renueva: hay que volver a entrar.
    if (response.status === 401) redirect("/login");
    if (response.status === 404) notFound();
    if (!response.ok) throw new Error(`GET ${path}: ${response.status}`);
    return response.json();
}
