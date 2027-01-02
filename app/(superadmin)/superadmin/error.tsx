"use client";

import { Button } from "@/components/ui/button";

export default function SuperAdminError({ reset }: { reset: () => void }) {
    return (
        <div role="alert" className="glass flex flex-col items-start gap-4 rounded-3xl p-6">
            <p>No pudimos cargar los datos. Revisá que el servidor esté disponible.</p>
            <Button onClick={reset} className="h-12 rounded-full">
                Reintentar
            </Button>
        </div>
    );
}
