"use client";

import { Field } from "@/components/shared/Field";
import { FormError } from "@/components/shared/FormError";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useActionState } from "react";
import { createGym } from "../actions";
import type { CreateGymState } from "../types";

export function CreateGymForm() {
    const [state, action, pending] = useActionState<CreateGymState, FormData>(
        createGym,
        {},
    );
    const { fieldErrors, values, owner } = state;

    return (
        <form action={action} className="flex flex-col gap-4">
            <Field
                name="name"
                label="Nombre del gimnasio"
                defaultValue={values?.name}
                errors={fieldErrors?.name}
            />

            {owner ? (
                <p className="rounded-2xl border p-3 text-sm">
                    La cuenta de {owner.email} ya quedó creada. Corregí el
                    nombre y volvé a guardar.
                </p>
            ) : (
                <>
                    <Field
                        name="ownerName"
                        label="Nombre del dueño"
                        autoComplete="off"
                        defaultValue={values?.ownerName}
                        errors={fieldErrors?.ownerName}
                    />
                    <Field
                        name="email"
                        label="Correo del dueño"
                        type="email"
                        autoComplete="off"
                        defaultValue={values?.email}
                        errors={fieldErrors?.email}
                    />
                    <Field
                        name="password"
                        label="Contraseña inicial"
                        type="password"
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={72}
                        errors={fieldErrors?.password}
                    />
                </>
            )}

            <FormError message={state.error} />

            <Button
                type="submit"
                disabled={pending}
                className="mt-2 h-12 rounded-full"
            >
                {pending && <Spinner aria-hidden />}
                {pending ? "Creando..." : "Crear gimnasio"}
            </Button>
        </form>
    );
}
