// app/(public)/login/LoginForm.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dumbbell } from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import type React from "react";
import { useState } from "react";

export function LoginFormContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError(
                    result.error.includes("401") ||
                        result.error.includes("Unauthorized")
                        ? "Invalid email or password"
                        : result.error,
                );
            } else if (result?.ok) {
                const callbackUrl =
                    searchParams.get("callbackUrl") || "/admin/dashboard";
                router.push(callbackUrl);
                router.refresh();
            } else {
                setError("An unexpected error occurred");
            }
        } catch (err) {
            console.error(err);
            setError(
                err instanceof Error
                    ? err.message
                    : "An unexpected error occurred",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-end">
            {/* Background image */}
            <img
                src="/thumb-1920-692043.jpg"
                alt="Imagen de fondo de gimnasio"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/70" />

            {/* Login panel */}
            <div className="relative z-10 w-full max-w-md mr-12 p-10 border border-primary/60 bg-background/90 backdrop-blur-sm">
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-5xl font-extrabold tracking-tight text-foreground">
                        BIENVENIDO
                        <br />
                        OTRA VEZ
                    </h1>
                    <p className="mt-4 text-sm uppercase tracking-widest text-muted-foreground">
                        La fuerza se gana. Gestiona tu imperio.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest text-primary">
                            Email
                        </Label>
                        <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="
              bg-transparent
              border border-primary/70
              text-foreground
              focus-visible:ring-primary
              focus-visible:ring-1
            "
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="text-xs uppercase tracking-widest text-primary">
                            Password
                        </Label>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="
              bg-transparent
              border border-primary/70
              text-foreground
              focus-visible:ring-primary
              focus-visible:ring-1
            "
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-destructive">{error}</p>
                    )}

                    <Button
                        type="submit"
                        disabled={loading}
                        className="
            w-full
            mt-6
            bg-primary
            text-primary-foreground
            hover:bg-primary/90
            uppercase
            tracking-widest
            font-bold
          "
                    >
                        {loading ? "Comenzando..." : "Iniciar Sesión"}
                    </Button>
                </form>

                {/* Footer */}
                <div className="mt-10 text-xs text-muted-foreground uppercase tracking-widest">
                    <Dumbbell className="inline-block ml-1 mb-1 me-4" />
                    Sólo personal autorizado.
                </div>
            </div>
        </div>
    );
}