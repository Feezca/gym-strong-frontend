export interface SaasPlan {
    id: number;
    name: string;
    description: string | null;
    monthlyPrice: number;
    /** null: sin límite de socios activos. */
    maxMembers: number | null;
    gymCount: number;
}

type PlanField = "name" | "description" | "monthlyPrice" | "maxMembers";

export interface PlanFormState {
    error?: string;
    fieldErrors?: Partial<Record<PlanField, string[]>>;
    values?: Record<PlanField, string>;
}

export interface AssignPlanState {
    error?: string;
    saved?: boolean;
}
