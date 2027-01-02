import { z } from "zod";

export const gymSchema = z.object({
    name: z.string().trim().min(1, "Ingresá el nombre del gimnasio."),
});

export const ownerSchema = z.object({
    ownerName: z.string().trim().min(1, "Ingresá el nombre del dueño."),
    email: z.string().trim().email("Ingresá un correo válido."),
    password: z
        .string()
        .min(8, "La contraseña debe tener al menos 8 caracteres.")
        .max(72, "La contraseña no puede superar los 72 caracteres."),
});
