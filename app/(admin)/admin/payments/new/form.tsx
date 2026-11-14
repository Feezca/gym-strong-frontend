"use client";
import { FormBuilder } from "@/components/form-builder";
import { FieldDef, SelectOption } from "@/components/types-form";
import z from "zod";

type FormProps = {
    memberOptions: SelectOption[]
}
export default function Form({ memberOptions }: FormProps) {

    const paymentOptions: SelectOption[] = [
        { label: "Efectivo", value: "cash" },
        { label: "Tarjeta de crédito", value: "credit_card" },
        { label: "Transferencia bancaria", value: "bank_transfer" },
    ];

    const statusOptions: SelectOption[] = [
        { label: "Pagado", value: "PAID" },
        { label: "Pendiente", value: "PENDING" },
        { label: "Vencido", value: "OVERDUE" },
    ];

    const schema = z.object({
        status: z.string(),
        member: z.object({
            id: z.coerce.number()
        }),
        amount: z.string(),
        date: z.string(),
        method: z.string()
    });
    type UserFormValues = z.infer<typeof schema>;
 

    const fields: FieldDef<UserFormValues>[] = [
       {
            name: "member.id",
            label: "Socio",
            type: "select",
            options: memberOptions,
       },
        {
            name: "status",
            label: "Estado",
            type: "select",
            options: statusOptions,
        },
        {
            name: "method",
            label: "Método de pago",
            type: "select",
            options: paymentOptions,
        },
        {
            name: "date",
            label: "Fecha de pago",
            type: "date",
        },
        {
            name: "amount",
            label: "Monto",
            type: "text",
            description:"Ingrese el monto del pago en formato numérico, por ejemplo: 25000, sin símbolos ni comas.",
        },
    ];

    return (
        <div>
            <FormBuilder
                title="Nuevo pago"
                className="max-w-1/3"
                columns={3}
                schema={schema}
                fields={fields}
                endpoint="/api/payment"
                method="POST"
                successPath="/admin/payments"
            />
        </div>
    );
}
