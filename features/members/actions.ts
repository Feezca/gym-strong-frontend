"use server";

import { adminFetch } from "@/lib/admin-api";
import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { memberSchema } from "./schema";
import type { MemberFormState } from "./types";

const GENERIC_ERROR = "No pudimos guardar. Probá de nuevo en unos minutos.";

/** Da de alta un socio, o lo edita si se pasa `id`. */
export async function saveMember(
    id: number | null,
    _previous: MemberFormState,
    formData: FormData,
): Promise<MemberFormState> {
    const text = (key: string) => String(formData.get(key) ?? "");
    const values = {
        name: text("name"),
        email: text("email"),
        phone: text("phone"),
        membershipType: text("membershipType"),
        joinDate: text("joinDate"),
        status: text("status") || "ACTIVE",
        trainerId: text("trainerId"),
    };

    const member = memberSchema.safeParse(values);
    if (!member.success) {
        return { values, fieldErrors: member.error.flatten().fieldErrors };
    }

    let memberId = id;
    try {
        const response = await adminFetch(
            id === null ? "/api/admin/members" : `/api/admin/members/${id}`,
            {
                method: id === null ? "POST" : "PUT",
                body: JSON.stringify({ ...member.data, id }),
            },
        );
        if (!response.ok) {
            return {
                values,
                error:
                    response.status === 401
                        ? "Tu sesión venció. Volvé a iniciar sesión."
                        : GENERIC_ERROR,
            };
        }
        memberId = (await response.json()).id;
    } catch (error) {
        unstable_rethrow(error);
        console.error(error);
        return { values, error: GENERIC_ERROR };
    }

    revalidatePath("/admin", "layout");
    redirect(`/admin/members/${memberId}`);
}
