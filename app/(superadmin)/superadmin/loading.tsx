import { Spinner } from "@/components/ui/spinner";

export default function SuperAdminLoading() {
    return (
        <div className="flex flex-1 items-center justify-center">
            <Spinner className="size-8" aria-label="Cargando" />
        </div>
    );
}
