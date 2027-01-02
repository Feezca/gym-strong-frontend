"use client";

import { Field } from "@/components/shared/Field";
import { FormError } from "@/components/shared/FormError";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useActionState } from "react";
import { savePlan } from "../actions";
import type { PlanFormState, SaasPlan } from "../types";

export function PlanForm({ plan }: { plan?: SaasPlan }) {
    const [state, action, pending] = useActionState<PlanFormState, FormData>(
        savePlan.bind(null, plan?.id ?? null),
        {},
    );
    const { fieldErrors } = state;
    const values = state.values ?? {
        name: plan?.name ?? "",
        description: plan?.description ?? "",
        monthlyPrice: plan ? String(plan.monthlyPrice) : "",
        maxMembers: plan?.maxMembers ? String(plan.maxMembers) : "",
    };

    return (
        <form action={action} className="flex flex-col gap-4">
            <Field
                name="name"
                label="Nombre del plan"
                maxLength={100}
                defaultValue={values.name}
                errors={fieldErrors?.name}
            />
            <Field
                name="description"
                label="Descripción (opcional)"
                required={false}
                maxLength={500}
                defaultValue={values.description}
                errors={fieldErrors?.description}
            />
            <Field
                name="monthlyPrice"
                label="Precio mensual (ARS)"
                type="number"
                inputMode="decimal"
                min={0}
                step="0.01"
                defaultValue={values.monthlyPrice}
                errors={fieldErrors?.monthlyPrice}
            />
            <Field
                name="maxMembers"
                label="Límite de socios activos (vacío: sin límite)"
                required={false}
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                defaultValue={values.maxMembers}
                errors={fieldErrors?.maxMembers}
            />

            <FormError message={state.error} />

            <Button type="submit" disabled={pending} className="mt-2 h-12 rounded-full">
                {pending && <Spinner aria-hidden />}
                {pending ? "Guardando..." : plan ? "Guardar cambios" : "Crear plan"}
            </Button>
        </form>
    );
}
