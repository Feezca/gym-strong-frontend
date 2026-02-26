"use client";
import { FormBuilder } from "@/components/form-builder";
import { FieldDef } from "@/components/types-form";
import z from "zod";

export default function Form() {
    const schema = z.object({
        name: z.string().min(3,"El nombre debe tener al menos 3 caracteres"),
        email: z.string().email(),
        password: z.string().min(6,"La contraseña debe tener al menos 6 caracteres"),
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
                onSuccess={() => console.log("saved")}
            />
        </div>
    );
}
