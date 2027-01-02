import { AdminNav } from "@/features/admin/components/AdminNav";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { Instrument_Sans } from "next/font/google";
import { redirect } from "next/navigation";

const instrumentSans = Instrument_Sans({ subsets: ["latin"] });

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "ADMIN") redirect("/login");

    return (
        <div className="flex h-dvh flex-col bg-background text-foreground md:flex-row">
            {/* El tema nuevo va por pantalla: las viejas conservan sus colores. */}
            <div className={`theme-member ${instrumentSans.className}`}>
                <AdminNav userName={session.user.name ?? session.user.email ?? ""} />
            </div>
            <main className="min-w-0 flex-1 overflow-auto">{children}</main>
        </div>
    );
}
