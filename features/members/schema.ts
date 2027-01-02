import { z } from "zod";

export const memberSchema = z.object({
    name: z.string().trim().min(1, "Ingresá el nombre del socio."),
    email: z.string().trim().email("Ingresá un correo válido."),
    phone: z.string().trim(),
    membershipType: z.string(),
    joinDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Ingresá la fecha de alta."),
    status: z.enum(["ACTIVE", "INACTIVE"]),
    trainerId: z
        .string()
        .regex(/^\d+$/, "Elegí un profe.")
        .transform(Number),
});
