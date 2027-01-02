import { Label } from "@/components/ui/label";

export function SelectField({
    name,
    label,
    errors,
    children,
    ...props
}: React.ComponentProps<"select"> & {
    name: string;
    label: string;
    errors?: string[];
}) {
    return (
        <div className="flex flex-col gap-2">
            <Label htmlFor={name}>{label}</Label>
            <select
                id={name}
                name={name}
                aria-invalid={!!errors}
                className="h-12 rounded-full border border-input bg-popover px-4 text-sm text-popover-foreground"
                {...props}
            >
                {children}
            </select>
            {errors && <p className="text-sm">{errors[0]}</p>}
        </div>
    );
}
