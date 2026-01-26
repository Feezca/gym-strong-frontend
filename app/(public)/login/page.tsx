// app/(public)/login/page.tsx
import { Suspense } from "react";
import { LoginFormContent } from "./LoginForm";

function LoginLoadingFallback() {
    return (
        <div className="relative min-h-screen w-full flex items-center justify-end">
            <img
                src="/thumb-1920-692043.jpg"
                alt="Imagen de fondo de gimnasio"
                className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/70" />
            <div className="relative z-10 w-full max-w-md mr-12 p-10 border border-primary/60 bg-background/90 backdrop-blur-sm">
                <div className="animate-pulse space-y-4">
                    <div className="h-16 bg-primary/20 rounded" />
                    <div className="h-10 bg-primary/20 rounded" />
                    <div className="h-10 bg-primary/20 rounded" />
                </div>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<LoginLoadingFallback />}>
            <LoginFormContent />
        </Suspense>
    );
}