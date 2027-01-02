"use server";

import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { superAdminFetch } from "@/lib/super-admin-api";
import { gymSchema, ownerSchema } from "./schema";
import type { CreateGymState } from "./types";

const GENERIC_ERROR = "No pudimos guardar. Probá de nuevo en unos minutos.";

function failureMessage(status: number, conflict: string) {
    if (status === 409) return conflict;
    if (status === 401) return "Tu sesión venció. Volvé a iniciar sesión.";
    return GENERIC_ERROR;
}

export async function createGym(
    previous: CreateGymState,
    formData: FormData,
): Promise<CreateGymState> {
    const text = (key: string) => String(formData.get(key) ?? "");
    const values = {
        name: text("name"),
        ownerName: text("ownerName"),
        email: text("email"),
    };
    let owner = previous.owner;

    const gym = gymSchema.safeParse(values);
    const newOwner = owner
        ? null
        : ownerSchema.safeParse({ ...values, password: text("password") });

    if (!gym.success || (newOwner && !newOwner.success)) {
        return {
            owner,
            values,
            fieldErrors: {
                ...gym.error?.flatten().fieldErrors,
                ...newOwner?.error?.flatten().fieldErrors,
            },
        };
    }

    let gymId: number;
    try {
        if (newOwner?.success) {
            const { ownerName, email, password } = newOwner.data;
            const response = await superAdminFetch("/register-admin", {
                method: "POST",
                body: JSON.stringify({ name: ownerName, email, password }),
            });
            if (!response.ok) {
                return {
                    values,
                    error: failureMessage(
                        response.status,
                        "Ya existe un usuario con ese correo.",
                    ),
                };
            }
            const created = await response.json();
            owner = { id: created.id, email: created.email };
        }

        const response = await superAdminFetch("/register-gym", {
            method: "POST",
            body: JSON.stringify({
                name: gym.data.name,
                adminUserId: owner!.id,
            }),
        });
        if (!response.ok) {
            return {
                owner,
                values,
                error: failureMessage(
                    response.status,
                    "Ya existe un gimnasio con ese nombre.",
                ),
            };
        }
        gymId = (await response.json()).id;
    } catch (error) {
        // Deja pasar el `redirect` de superAdminFetch.
        unstable_rethrow(error);
        console.error(error);
        return { owner, values, error: GENERIC_ERROR };
    }

    revalidatePath("/superadmin", "layout");
    redirect(`/superadmin/gimnasios/${gymId}`);
}
