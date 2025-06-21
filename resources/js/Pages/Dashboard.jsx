import DataTable from "@/Components/Table/DataTable";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { Head } from "@inertiajs/react";

export default function Dashboard({ auth, user, recentlyAdded }) {
    return (
        <DashboardLayout>
            <Head title="Dashboard" />

            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Welcome, {auth?.user?.name || "Admin"}!
                </h1>
                <p className="mt-2 text-gray-600">
                    This is a summary of the website's activity.
                </p>
            </div>

            {/* Stats Cards */}
            <div
                className={`grid grid-cols-1 gap-5 mt-5 sm:grid-cols-2 ${auth.user.role === "superadmin" ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
            >
                {/* Card 4 */}
                {auth.user.role === "superadmin" && (
                    <div className="p-5 bg-white rounded-lg shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    Users
                                </p>
                                <p className="text-2xl font-semibold text-gray-700">
                                    {user?.total}
                                </p>
                            </div>
                            <div className="p-3 bg-red-100 rounded-full">
                                <svg
                                    className="w-6 h-6 text-red-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                    ></path>
                                </svg>
                            </div>
                        </div>
                        <p
                            className={`flex items-center text-sm ${user?.perubahan_mingguan.startsWith("+") ? "text-green-500" : "text-red-500"}`}
                        >
                            <span>{user?.perubahan_mingguan}</span>
                            <span className="ml-1">from last week</span>
                        </p>
                    </div>
                )}
            </div>

            {/* Recently Card */}
            <div className=" mt-8">
                <div className="p-6 bg-white rounded-lg shadow">
                    <h2 className="mb-4 text-xl font-semibold text-gray-800">
                        Recently Added Content
                    </h2>
                    <div className="h-80">
                        <DataTable
                            dataSource={recentlyAdded}
                            columns={[
                                {
                                    title: "-",
                                    dataIndex: "type",
                                    key: "type",
                                },
                                {
                                    title: "-",
                                    dataIndex: "title",
                                    key: "title",
                                    sorter: (a, b) =>
                                        a.title.localeCompare(b.title),
                                },
                                {
                                    title: "-",
                                    dataIndex: "created_at",
                                    key: "created_at",
                                    render: (text) => {
                                        const date = new Date(text);

                                        // Format jam dan menit
                                        const timeFormatter =
                                            new Intl.DateTimeFormat("id-ID", {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                                hour12: false, // Gunakan format 24 jam
                                            });

                                        // Format tanggal
                                        const dateFormatter =
                                            new Intl.DateTimeFormat("id-ID", {
                                                day: "2-digit",
                                                month: "2-digit",
                                                year: "numeric",
                                            });

                                        // Gabungkan dalam format jam - tanggal
                                        return `${timeFormatter.format(date)} - ${dateFormatter.format(date)}`;
                                    },
                                },
                                {
                                    title: "-",
                                    dataIndex: "unit_kerja",
                                    key: "unit_kerja",
                                    render: (unit_kerja) => unit_kerja ?? "-",
                                },
                            ]}
                        />
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
