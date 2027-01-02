import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** Campo de formulario con etiqueta y primer error. */
export function Field({
    name,
    label,
    errors,
    ...props
}: React.ComponentProps<"input"> & {
    name: string;
    label: string;
    errors?: string[];
}) {
    return (
        <div className="flex flex-col gap-2">
            <Label htmlFor={name}>{label}</Label>
            <Input
                id={name}
                name={name}
                required
                aria-invalid={!!errors}
                className="h-12 rounded-full px-4 dark:bg-white/10"
                {...props}
            />
            {errors && <p className="text-sm">{errors[0]}</p>}
        </div>
    );
}
