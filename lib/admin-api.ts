import { fetchWithAuth } from "@/lib/actions";
import { notFound, redirect } from "next/navigation";

const API_URL = process.env.API_URL || "http://localhost:8080";

/** Llamada autenticada al backend como admin. Solo para código de servidor. */
export function adminFetch(path: string, init?: RequestInit) {
    return fetchWithAuth(`${API_URL}${path}`, { ...init, cache: "no-store" });
}

export async function adminGet<T>(path: string): Promise<T> {
    const response = await adminFetch(path);
    if (response.status === 401) redirect("/login");
    if (response.status === 404) notFound();
    if (!response.ok) throw new Error(`GET ${path}: ${response.status}`);
    return response.json();
}
