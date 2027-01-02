import { LoginForm } from "@/features/auth/components/LoginForm";
import { Dumbbell } from "lucide-react";
import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Image from "next/image";

const instrumentSans = Instrument_Sans({ subsets: ["latin"] });

export const metadata: Metadata = { title: "Iniciar sesión - GymApp" };

export default async function LoginPage({
    searchParams,
}: {
    searchParams: Promise<{ callbackUrl?: string | string[] }>;
}) {
    const { callbackUrl } = await searchParams;

    return (
        <div
            className={`theme-member ${instrumentSans.className} flex min-h-dvh flex-col`}
        >
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col p-5 md:p-6 lg:px-8">
                <header className="flex items-center justify-end gap-2 font-semibold">
                    <span className="glass flex size-10 items-center justify-center rounded-full">
                        <Dumbbell className="size-5" aria-hidden />
                    </span>
                    GymApp
                </header>

                <main className="flex flex-1 items-center py-6">
                    <div className="grid w-full items-center gap-6 md:grid-cols-5 lg:grid-cols-12 lg:gap-8">
                        <section className="mx-auto flex w-full max-w-md flex-col gap-6 md:glass md:col-span-3 md:max-w-none md:rounded-3xl md:p-6 lg:col-span-5 lg:p-8">
                            <div className="flex flex-col gap-2">
                                <h1 className="text-2xl font-bold tracking-tight">
                                    Qué bueno verte en GymApp
                                </h1>
                                <p className="text-sm text-muted-foreground">
                                    Ingresá para gestionar tu gimnasio o ver tu
                                    rutina de hoy.
                                </p>
                            </div>

                            <div className="max-md:glass max-md:rounded-3xl max-md:p-6">
                                <LoginForm
                                    callbackUrl={
                                        typeof callbackUrl === "string"
                                            ? callbackUrl
                                            : undefined
                                    }
                                />
                            </div>
                        </section>

                        <div className="glass hidden rounded-3xl p-2 md:col-span-2 md:block lg:col-span-7">
                            <div className="relative aspect-[5/6] overflow-hidden rounded-2xl lg:aspect-[4/3]">
                                <Image
                                    src="/login-hero.jpg"
                                    alt="Persona entrenando con mancuernas en un gimnasio"
                                    fill
                                    sizes="(min-width: 1024px) 640px, 40vw"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
