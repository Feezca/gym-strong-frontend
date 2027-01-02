"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { getSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import type React from "react";
import { useState } from "react";
import { getPostLoginPath } from "../redirect";

const INPUT_CLASS =
    "h-12 rounded-full border-white/20 bg-white/10 pl-12 text-white dark:bg-white/10 focus-visible:border-white focus-visible:ring-white/30";
const ICON_CLASS =
    "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-white/70";

const GENERIC_ERROR =
    "No pudimos iniciar sesión. Probá de nuevo en unos minutos.";

export function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setLoading(true);
        setError("");

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (!result?.ok || result.error) {
                setError(
                    result?.error === "CredentialsSignin"
                        ? "El correo o la contraseña no son correctos."
                        : GENERIC_ERROR,
                );
                setLoading(false);
                return;
            }

            const session = await getSession();
            const path = getPostLoginPath(
                session?.user?.role,
                callbackUrl,
                window.location.origin,
            );

            if (!path) {
                await signOut({ redirect: false });
                setError("Tu usuario no tiene un rol habilitado.");
                setLoading(false);
                return;
            }

            // El botón sigue en "cargando" mientras cambia de pantalla.
            router.push(path);
            router.refresh();
        } catch (err) {
            console.error(err);
            setError(GENERIC_ERROR);
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
                <Label htmlFor="login-email" className="text-xs">
                    Tu correo electrónico
                </Label>
                <div className="relative">
                    <Mail className={ICON_CLASS} aria-hidden />
                    <Input
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Ingresá tu correo"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={INPUT_CLASS}
                    />
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <Label htmlFor="login-password" className="text-xs">
                    Contraseña
                </Label>
                <div className="relative">
                    <Lock className={ICON_CLASS} aria-hidden />
                    <Input
                        id="login-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Ingresá tu contraseña"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`${INPUT_CLASS} pr-14`}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={
                            showPassword
                                ? "Ocultar contraseña"
                                : "Mostrar contraseña"
                        }
                        className="absolute right-0 top-0 flex size-12 items-center justify-center rounded-full text-white/80 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-white/50"
                    >
                        {showPassword ? (
                            <EyeOff className="size-5" aria-hidden />
                        ) : (
                            <Eye className="size-5" aria-hidden />
                        )}
                    </button>
                </div>
            </div>

            {error && (
                <p
                    role="alert"
                    className="rounded-2xl border border-destructive bg-destructive/25 p-3 text-sm text-white"
                >
                    {error}
                </p>
            )}

            <Button
                type="submit"
                disabled={loading}
                className="mt-2 h-12 w-full rounded-full"
            >
                {loading && <Spinner aria-hidden />}
                {loading ? "Ingresando..." : "Iniciar sesión"}
            </Button>
        </form>
    );
}
