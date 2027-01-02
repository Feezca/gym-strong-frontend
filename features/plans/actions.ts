"use server";

import { superAdminFetch } from "@/lib/super-admin-api";
import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { planSchema } from "./schema";
import type { AssignPlanState, PlanFormState } from "./types";

const GENERIC_ERROR = "No pudimos guardar. Probá de nuevo en unos minutos.";

function failureMessage(status: number) {
    if (status === 409) return "Ya existe un plan con ese nombre.";
    if (status === 401) return "Tu sesión venció. Volvé a iniciar sesión.";
    return GENERIC_ERROR;
}

/** Crea el plan, o lo edita si se pasa `id`. */
export async function savePlan(
    id: number | null,
    _previous: PlanFormState,
    formData: FormData,
): Promise<PlanFormState> {
    const text = (key: string) => String(formData.get(key) ?? "");
    const values = {
        name: text("name"),
        description: text("description"),
        monthlyPrice: text("monthlyPrice"),
        maxMembers: text("maxMembers"),
    };

    const plan = planSchema.safeParse(values);
    if (!plan.success) {
        return { values, fieldErrors: plan.error.flatten().fieldErrors };
    }

    try {
        const response = await superAdminFetch(id === null ? "/plans" : `/plans/${id}`, {
            method: id === null ? "POST" : "PUT",
            body: JSON.stringify(plan.data),
        });
        if (!response.ok) {
            return { values, error: failureMessage(response.status) };
        }
    } catch (error) {
        unstable_rethrow(error);
        console.error(error);
        return { values, error: GENERIC_ERROR };
    }

    revalidatePath("/superadmin", "layout");
    redirect("/superadmin/planes");
}

export async function assignPlan(
    gymId: number,
    _previous: AssignPlanState,
    formData: FormData,
): Promise<AssignPlanState> {
    const planId = String(formData.get("planId") ?? "");

    try {
        const response = await superAdminFetch(`/gyms/${gymId}/plan`, {
            method: "PUT",
            body: JSON.stringify({ planId: planId ? Number(planId) : null }),
        });
        if (!response.ok) return { error: failureMessage(response.status) };
    } catch (error) {
        unstable_rethrow(error);
        console.error(error);
        return { error: GENERIC_ERROR };
    }

    revalidatePath("/superadmin", "layout");
    return { saved: true };
}
