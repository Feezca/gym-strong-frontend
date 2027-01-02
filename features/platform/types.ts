export interface PlatformOverview {
    gyms: number;
    activeMembers: number;
    newGymsThisMonth: number;
    /** Suma de los planes asignados hoy; no son cobros. */
    monthlyRevenue: number;
    gymsWithoutPlan: number;
    unreadableGyms: number;
    signups: { month: string; gyms: number }[];
    nearLimit: {
        gymId: number;
        name: string;
        planName: string;
        activeMembers: number;
        maxMembers: number;
    }[];
}
