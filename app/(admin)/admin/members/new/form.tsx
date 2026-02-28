"use client";
import { FormBuilder } from "@/components/form-builder";
import { FieldDef, SelectOption } from "@/components/types-form";
import z from "zod";

type FormProps = {
    trainerOptions: SelectOption[]
}
export default function Form({ trainerOptions }: FormProps) {
    const schema = z.object({
        name: z.string().min(3),
        email: z.string().email(),
        phone: z.string().optional(),
        membershipType: z.string().optional(),
        joinDate: z.string(),
        trainerId: z.coerce.number()
    });
    type UserFormValues = z.infer<typeof schema>;

    const membershipOptions: SelectOption[] = [
        { label: "Básica", value: "basic" },
        { label: "Premium", value: "premium" },
        { label: "VIP", value: "vip" },
    ];  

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
            name: "phone",
            label: "Teléfono",
            type: "text",
            placeholder: "341-555-1234",
        },
        {
            name: "membershipType",
            label: "Tipo de membresía",
            type: "select",
            options: membershipOptions,
        },
        {
            name: "joinDate",
            label: "Fecha de ingreso",
            type: "date",
        },
        {
            name: "trainerId",
            label: "Entrenador asignado",
            type: "select",
            options: trainerOptions,
            span:4
        }
    ];

    return (
        <div>
            <FormBuilder
                title="Nuevo socio"
                className="max-w-1/3"
                columns={3}
                schema={schema}
                fields={fields}
                endpoint="/api/member"
                method="POST"
                successPath="/admin/members"
            />
        </div>
    );
}
