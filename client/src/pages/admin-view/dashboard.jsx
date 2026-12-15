
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    DollarSign,
    ShoppingBag,
    Package,
    Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import {
    BarChart, Bar,
    LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";


function AdminDashboard() {

const [dashboardData, setDashboardData] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
});
const chartColors = ["#16a34a", "#2563eb", "#facc15", "#f97316", "#e11d48"];

const [loading, setLoading] = useState(true);
const [yearlyStats, setYearlyStats] = useState([]);
const [yearlyStatsLoading, setYearlyStatsLoading] = useState(true);


useEffect(() => {
    const socket = io("http://localhost:5000");

    async function fetchDashboardStats() {
        try {
            const response = await fetch(
                "http://localhost:5000/api/admin/dashboard/stats"
            );

            const result = await response.json();

            if (result.success) {
                setDashboardData(result.data);
            }
        } catch (error) {
            console.error("Dashboard fetch error:", error);
        } finally {
            setLoading(false);
        }
    }

    async function fetchYearlyStats() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/admin/dashboard/yearly-stats"
        );

        const result = await response.json();

        if (result.success) {
            setYearlyStats(result.data);
        }
    } catch (error) {
        console.error("Yearly stats fetch error:", error);
    } finally {
        setYearlyStatsLoading(false);
    }
    }

    fetchDashboardStats();
    fetchYearlyStats();

    socket.on("orderUpdated", () => {
        fetchDashboardStats();
        fetchYearlyStats();
    });

    socket.on("connect", () => {
        fetchDashboardStats();
        fetchYearlyStats();
    });

    return () => {
        socket.disconnect();
    };
}, []);

    


    const dashboardStats = [
        {
            title: "Total Revenue",
            value: `$${dashboardData.totalRevenue.toFixed(2)}`,
            icon: DollarSign,
        },
        {
            title: "Total Orders",
            value: dashboardData.totalOrders,
            icon: ShoppingBag,
        },
        {
            title: "Total Products",
            value: dashboardData.totalProducts,
            icon: Package,
        },
        {
            title: "Total Customers",
            value: dashboardData.totalCustomers,
            icon: Users,
        },
    ];

    return (
        <div className="flex flex-col gap-6 p-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Dashboard
                </h1>
                <p className="text-muted-foreground">
                    Welcome to your SuperStyles admin dashboard.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {dashboardStats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <Card key={stat.title}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.title}
                                </CardTitle>
                                <Icon className="h-5 w-5 text-muted-foreground" />
                            </CardHeader>

                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {loading ? "Loading..." : stat.value}
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

<div className="grid gap-6 md:grid-cols-2">

    {/* Yearly Revenue Chart */}
    <Card>
        <CardHeader>
            <CardTitle>Yearly Revenue</CardTitle>
        </CardHeader>

        <CardContent>
            {yearlyStatsLoading ? (
                <p className="text-muted-foreground">Loading chart...</p>
            ) : yearlyStats.length === 0 ? (
                <p className="text-muted-foreground">
                    No paid sales data available yet.
                </p>
            ) : (
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={yearlyStats}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip
                            formatter={(value) => [
                                `$${Number(value).toLocaleString("en-US")}`,
                                "Revenue",
                            ]}
                        />
                        <Legend />
                        <Bar
                            dataKey="totalRevenue"
                            name="Revenue"
                            fill="#16a34a"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </CardContent>
    </Card>

    {/* Yearly Sales Chart */}
    <Card>
        <CardHeader>
            <CardTitle>Yearly Sales</CardTitle>
        </CardHeader>

        <CardContent>
            {yearlyStatsLoading ? (
                <p className="text-muted-foreground">Loading chart...</p>
            ) : yearlyStats.length === 0 ? (
                <p className="text-muted-foreground">
                    No paid sales data available yet.
                </p>
            ) : (
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={yearlyStats}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Legend />
                        <Bar
                            dataKey="totalSales"
                            name="Paid Orders"
                            fill="#2563eb"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </CardContent>
    </Card>
   </div>

   {/* Line Chart for Yearly Revenue */}

  </div>
 );
}

export default AdminDashboard;

