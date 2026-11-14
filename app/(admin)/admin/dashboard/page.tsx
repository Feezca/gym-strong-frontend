import { get } from "@/app/base/lib/client/base";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Member } from "@/lib/types";
import { Users, CreditCard, TrendingUp, Package } from "lucide-react";

export default async function AdminDashboard() {
    
    const lastFourMemberResponse = (await get("/api/member/recent")).data as Member[];
    const memberStats = (await get("/api/member/statistics")).data as {
        totalMembers: number;
        activeMembers: number;
        newMembersThisMonth: Member[];
        monthlyGrowthPercentage: number;
    };
    
    const stats = [
        {
            title: "Socios Activos",
            value: memberStats.activeMembers.toString(),
            change: `${memberStats.monthlyGrowthPercentage}%`,
            icon: Users,
        },
        {
            title: "Ingresos del Mes",
            value: "18420",
            change: "+8%",
            icon: TrendingUp,
        },
        {
            title: "Pagos Pendientes",
            value: "23",
            change: "-5%",
            icon: CreditCard,
        },
        {
            title: "Productos Vendidos",
            value: "89",
            change: "+15%",
            icon: Package,
        },
    ];

    const transformAmountsInK = (amount: number) => {
        if (amount >= 1000) {
            return (amount / 1000).toFixed(1) + "K";
        }
        return amount.toString();
    };

    const calculateDaysJoined = (joinDate: string) => {
        const joinDateObj = new Date(joinDate);
        const currentDate = new Date();
        const diffTime = Math.abs(currentDate.getTime() - joinDateObj.getTime());
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    return (
        <div className="p-8">
            <div className="mb-8">
                <p className="text-2xl font-semibold text-primary">Dashboard</p>
                <p className="text-muted-foreground font-medium text-sm mt-2">
                    Reporte general del gimnasio
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card
                            key={stat.title}
                            className="border-primary border-0 border-t-2  "
                        >
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-primary text-lg ">
                                    {stat.title}
                                </CardTitle>
                                <div
                                    className={`bg-primary-foreground p-2 rounded-lg`}
                                >
                                    <Icon className={`h-4 w-4 text-primary`} />
                                </div>
                            </CardHeader>
                            <CardContent className="flex w-full justify-between items-baseline">
                                <div className="text-5xl font-bold text-secondary-foreground italic">
                                    { transformAmountsInK(Number(stat.value)) }
                                </div>
                                <p className="text-sm text-primary/50 mt-1">
                                    <Badge
                                        variant={"outline"}
                                        className={
                                            stat.change.startsWith("+")
                                                ? "text-primary"
                                                : "text-red-600"
                                        }
                                    >
                                        {stat.change}
                                    </Badge>
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <Card className="pt-0">
                    <CardHeader className="border-0 border-s-2 border-primary h-16 flex items-center px-6">
                        <CardTitle className="text-primary text-2xl italic">
                            Nuevos Socios
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {lastFourMemberResponse.map((member) => (
                                <div
                                    key={member.id}
                                    className="flex items-center gap-4"
                                >
                                    <div className="h-10 w-10 rounded-full border-2 border-primary flex items-center justify-center">
                                        <Users className="h-5 w-5 text-primary" />
                                    </div>
                                    <div className="flex justify-between w-full">
                                        <div>
                                            <p className="font-medium text-secondary-foreground">
                                                Miembro {member.name}
                                            </p>
                                            <p className="text-sm text-accent/50">
                                                Se unió hace {calculateDaysJoined(member.joinDate)} días
                                            </p>
                                        </div>
                                        <Badge variant="outline" className="rounded-none h-6">{member.status}</Badge>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="pt-0">
                    <CardHeader className="border-0 border-s-2 border-primary h-16 flex items-center px-6">
                        <CardTitle className="text-primary italic text-2xl">
                            Últimos Pagos
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="flex items-center justify-between"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-full border-2 border-primary  flex items-center justify-center">
                                            <CreditCard className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-secondary-foreground">
                                                Pago {i}
                                            </p>
                                            <p className="text-sm text-accent/50">
                                                Hace {i} horas
                                            </p>
                                        </div>
                                    </div>
                                    <span className="font-semibold text-secondary-foreground italic text-xl">
                                        $120
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
