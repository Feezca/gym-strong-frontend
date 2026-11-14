"use client";
import { FormBuilder } from "@/components/form-builder";
import { FieldDef } from "@/components/types-form";
import { useRouter } from "next/navigation";
import z from "zod";

export default function Form() {

    const router = useRouter();

    const schema = z.object({
        name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
        email: z.string().email(),
        password: z
            .string()
            .min(6, "La contraseña debe tener al menos 6 caracteres"),
        agreedAmount: z.coerce
            .number()
            .min(1, "El importe debe ser mayor a cero")
            .finite("Ingresá un importe válido"),
        paymentType: z.enum(["WEEKLY", "BIWEEKLY", "SESSION", "MONTHLY"]),
    });
    type UserFormValues = z.infer<typeof schema>;

    const fields: FieldDef<UserFormValues>[] = [
        {
            name: "name",
            label: "Nombre completo",
            type: "text",
            placeholder: "Juan Pérez",
        },
        {
            name: "email",
            label: "Correo electrónico",
            type: "text",
            placeholder: "juan@ejemplo.com",
        },
        {
            name: "password",
            label: "Contraseña",
            type: "password",
            placeholder: "••••••••",
        },
        {
            name: "agreedAmount",
            label: "Pago acordado",
            type: "number",
        },
        {
            name: "paymentType",
            label: "Frecuencia de pago",
            type: "select",
            options: [
                {
                    label: "Semanal",
                    value: "WEEKLY",
                },
                {
                    label: "Quincenal",
                    value: "BIWEEKLY",
                },
                {
                    label: "Por Sesión",
                    value: "SESSION",
                },
                {
                    label: "Mensual",
                    value: "MONTHLY",
                },
            ],
        },
    ];

    return (
        <div>
            <FormBuilder
                title="Nuevo entrenador"
                className="max-w-1/3"
                columns={3}
                schema={schema}
                fields={fields}
                endpoint="/api/admin/staff"
                method="POST"
                onSuccess={() => router.back()}
            />
        </div>
    );
}
