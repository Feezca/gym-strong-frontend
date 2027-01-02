import { SuperAdminNav } from "@/features/platform/components/SuperAdminNav";
import { authOptions } from "@/lib/auth";
import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { Instrument_Sans } from "next/font/google";
import { redirect } from "next/navigation";

const instrumentSans = Instrument_Sans({ subsets: ["latin"] });

export const metadata: Metadata = { title: "Superadmin - GymApp" };

export default async function SuperAdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "SUPERADMIN") redirect("/login");

    return (
        <div
            className={`theme-member ${instrumentSans.className} flex min-h-dvh flex-col md:flex-row`}
        >
            <SuperAdminNav
                userName={session.user.name ?? session.user.email ?? ""}
            />
            <main className="flex min-w-0 flex-1 flex-col gap-6 p-5 md:p-8">
                {children}
            </main>
        </div>
    );
}
