import { z } from "zod";

export const planSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Ingresá el nombre del plan.")
        .max(100, "El nombre no puede superar los 100 caracteres."),
    description: z
        .string()
        .trim()
        .max(500, "La descripción no puede superar los 500 caracteres."),
    monthlyPrice: z
        .string()
        .trim()
        .regex(/^\d{1,10}(\.\d{1,2})?$/, "Ingresá un precio válido.")
        .transform(Number),
    // Vacío significa sin límite.
    maxMembers: z
        .string()
        .trim()
        .regex(/^([1-9]\d{0,8})?$/, "Ingresá un número mayor que cero o dejalo vacío.")
        .transform((value) => (value ? Number(value) : null)),
});
