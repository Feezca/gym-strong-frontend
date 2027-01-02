import { Instrument_Sans } from "next/font/google";

const instrumentSans = Instrument_Sans({ subsets: ["latin"] });

/** Contenedor de las pantallas nuevas dentro de áreas que todavía tienen pantallas viejas. */
export function ThemedPage({ children }: { children: React.ReactNode }) {
    return (
        <div className={`theme-member ${instrumentSans.className} flex min-h-full flex-col gap-6 p-5 md:p-8`}>
            {children}
        </div>
    );
}
