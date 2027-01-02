export function FormError({ message }: { message?: string }) {
    if (!message) return null;
    return (
        <p
            role="alert"
            className="rounded-2xl border border-destructive bg-destructive/25 p-3 text-sm"
        >
            {message}
        </p>
    );
}
