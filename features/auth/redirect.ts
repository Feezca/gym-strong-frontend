import type { Role } from "@/lib/types";

const HOME: Record<Role, string> = {
    SUPERADMIN: "/superadmin",
    ADMIN: "/admin/dashboard",
    TRAINER: "/trainer/dashboard",
    MEMBER: "/member/routine",
};

const AREA: Record<Role, string> = {
    SUPERADMIN: "/superadmin",
    ADMIN: "/admin",
    TRAINER: "/trainer",
    MEMBER: "/member",
};

/**
 * Destino después de iniciar sesión. Solo respeta `callbackUrl` si es del mismo
 * origen y del área del rol (evita redirecciones abiertas).
 */
export function getPostLoginPath(
    role: string | undefined,
    callbackUrl: string | undefined,
    origin: string,
): string | null {
    if (!role || !(role in HOME)) return null;
    const key = role as Role;

    if (callbackUrl) {
        try {
            const url = new URL(callbackUrl, origin);
            const area = AREA[key];
            if (
                url.origin === origin &&
                (url.pathname === area || url.pathname.startsWith(`${area}/`))
            ) {
                return url.pathname + url.search + url.hash;
            }
        } catch {
            // callbackUrl mal formado: se usa el inicio del rol.
        }
    }

    return HOME[key];
}
