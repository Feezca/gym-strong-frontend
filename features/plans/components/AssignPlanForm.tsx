"use client";

import { FormError } from "@/components/shared/FormError";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { useActionState } from "react";
import { assignPlan } from "../actions";
import type { AssignPlanState, SaasPlan } from "../types";

export function AssignPlanForm({
    gymId,
    planId,
    plans,
}: {
    gymId: number;
    planId: number | null;
    plans: SaasPlan[];
}) {
    const [state, action, pending] = useActionState<AssignPlanState, FormData>(
        assignPlan.bind(null, gymId),
        {},
    );

    return (
        <form action={action} className="flex flex-col gap-3">
            <Label htmlFor="planId">Plan asignado</Label>
            <div className="flex flex-wrap gap-2">
                {/* El key remonta el select cuando cambia el plan guardado. */}
                <select
                    key={planId ?? "none"}
                    id="planId"
                    name="planId"
                    defaultValue={planId ?? ""}
                    className="h-12 min-w-56 rounded-full border border-input bg-popover px-4 text-sm text-popover-foreground"
                >
                    <option value="">Sin plan</option>
                    {plans.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                            {plan.name}
                        </option>
                    ))}
                </select>
                <Button type="submit" disabled={pending} className="h-12 rounded-full">
                    {pending && <Spinner aria-hidden />}
                    Guardar plan
                </Button>
            </div>
            <FormError message={state.error} />
            {state.saved && !pending && (
                <p role="status" className="text-sm">Plan guardado.</p>
            )}
        </form>
    );
}
