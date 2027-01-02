"use client";

import { Field } from "@/components/shared/Field";
import { FormError } from "@/components/shared/FormError";
import { SelectField } from "@/components/shared/SelectField";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useActionState } from "react";
import { saveMember } from "../actions";
import { MEMBERSHIPS } from "../format";
import type { Member, MemberFormState, Trainer } from "../types";

export function MemberForm({
    member,
    trainers,
    today,
}: {
    member?: Member;
    trainers: Trainer[];
    today: string;
}) {
    const [state, action, pending] = useActionState<MemberFormState, FormData>(
        saveMember.bind(null, member?.id ?? null),
        {},
    );
    const { fieldErrors } = state;
    const values = state.values ?? {
        name: member?.name ?? "",
        email: member?.email ?? "",
        phone: member?.phone ?? "",
        membershipType: member?.membershipType ?? "",
        joinDate: member?.joinDate ?? today,
        status: member?.status ?? "ACTIVE",
        trainerId: member?.trainerId ? String(member.trainerId) : "",
    };
    // Conserva un tipo cargado a mano que no esté en la lista.
    const memberships = values.membershipType && !(values.membershipType in MEMBERSHIPS)
        ? { ...MEMBERSHIPS, [values.membershipType]: values.membershipType }
        : MEMBERSHIPS;

    return (
        <form action={action} className="grid gap-4 sm:grid-cols-2">
            <Field name="name" label="Nombre y apellido" defaultValue={values.name} errors={fieldErrors?.name} />
            <Field name="email" label="Correo" type="email" defaultValue={values.email} errors={fieldErrors?.email} />
            <Field name="phone" label="Teléfono (opcional)" type="tel" required={false} defaultValue={values.phone} errors={fieldErrors?.phone} />
            <Field name="joinDate" label="Fecha de alta" type="date" defaultValue={values.joinDate} errors={fieldErrors?.joinDate} />
            <SelectField key={`plan-${values.membershipType}`} name="membershipType" label="Plan" defaultValue={values.membershipType}>
                <option value="">Sin plan</option>
                {Object.entries(memberships).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                ))}
            </SelectField>
            <SelectField key={`profe-${values.trainerId}`} name="trainerId" label="Profe asignado" required defaultValue={values.trainerId} errors={fieldErrors?.trainerId}>
                <option value="">Elegí un profe</option>
                {trainers.map((trainer) => (
                    <option key={trainer.id} value={trainer.id}>{trainer.name}</option>
                ))}
            </SelectField>
            {member && (
                <SelectField key={`estado-${values.status}`} name="status" label="Estado" defaultValue={values.status}>
                    <option value="ACTIVE">Activo</option>
                    <option value="INACTIVE">Inactivo</option>
                </SelectField>
            )}

            <div className="flex flex-col gap-4 sm:col-span-2">
                {trainers.length === 0 && (
                    <p className="text-sm">Para dar de alta un socio primero sumá un profe en Equipo.</p>
                )}
                <FormError message={state.error} />
                <Button type="submit" disabled={pending || trainers.length === 0} className="h-12 rounded-full">
                    {pending && <Spinner aria-hidden />}
                    {pending ? "Guardando..." : member ? "Guardar cambios" : "Crear socio"}
                </Button>
            </div>
        </form>
    );
}
