export interface Gym {
    id: number;
    name: string;
    ownerName: string;
    ownerEmail: string;
    createdAt: string | null;
    /** null si el backend no pudo leer el esquema del gimnasio. */
    activeMembers: number | null;
    trainers: number | null;
    planId: number | null;
    planName: string | null;
    maxMembers: number | null;
}

/** Formato `Page` de Spring. */
export interface Page<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    number: number;
}

export interface CreateGymState {
    error?: string;
    fieldErrors?: Partial<Record<"name" | "ownerName" | "email" | "password", string[]>>;
    /** Dueño ya creado en un intento anterior: al reintentar solo se crea el gimnasio. */
    owner?: { id: number; email: string };
    values?: { name: string; ownerName: string; email: string };
}
