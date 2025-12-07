"use client";

import { useEffect, useState } from "react";
import { getOrders } from "@/lib/api";
import type { Order } from "@/lib/api";
import { Package, Clock, Truck, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const statusConfig: Record<string, { label: string; icon: React.ElementType; color: string }> = {
    pending: { label: "Pending", icon: Clock, color: "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20" },
    processing: { label: "Processing", icon: Package, color: "text-blue-600 bg-blue-100 dark:bg-blue-900/20" },
    shipped: { label: "Shipped", icon: Truck, color: "text-purple-600 bg-purple-100 dark:bg-purple-900/20" },
    delivered: { label: "Delivered", icon: CheckCircle, color: "text-green-600 bg-green-100 dark:bg-green-900/20" },
    cancelled: { label: "Cancelled", icon: XCircle, color: "text-red-600 bg-red-100 dark:bg-red-900/20" },
};

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    async function loadOrders() {
        try {
            const data = await getOrders();
            setOrders(data);
        } catch (error) {
            console.error("Failed to load orders:", error);
        } finally {
            setLoading(false);
        }
    }

    const formatDate = (dateString?: string) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const getStatusConfig = (status: string) => {
        return statusConfig[status] || statusConfig.pending;
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-vapor-black dark:text-white mb-2">
                    Orders
                </h1>
                <p className="text-gray-500">View and manage customer orders</p>
            </div>

            {loading ? (
                <div className="text-gray-400">Loading orders...</div>
            ) : orders.length === 0 ? (
                <div className="bg-white dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10 p-12 text-center">
                    <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-vapor-black dark:text-white mb-2">No orders yet</h3>
                    <p className="text-gray-500">Orders will appear here when customers make purchases.</p>
                    <p className="text-sm text-gray-400 mt-4 italic">
                        Note: This is a demo store. The checkout flow simulates orders without creating real database entries.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table View */}
                    <div className="hidden md:block bg-white dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 dark:bg-white/10 border-b border-gray-200 dark:border-white/10">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Order
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Date
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Items
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Total
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                                    {orders.map((order) => {
                                        const config = getStatusConfig(order.status);
                                        const StatusIcon = config.icon;
                                        return (
                                            <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="font-bold text-vapor-black dark:text-white">
                                                        #{order.id}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {formatDate(order.created_at)}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    {order.items?.length || 0} item(s)
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap font-medium text-vapor-black dark:text-white">
                                                    ${order.total.toFixed(2)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", config.color)}>
                                                        <StatusIcon className="h-3 w-3 mr-1" />
                                                        {config.label}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Mobile Card View */}
                    <div className="md:hidden space-y-4">
                        {orders.map((order) => {
                            const config = getStatusConfig(order.status);
                            const StatusIcon = config.icon;
                            return (
                                <div
                                    key={order.id}
                                    className="bg-white dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10 p-4"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-bold text-vapor-black dark:text-white">
                                            Order #{order.id}
                                        </span>
                                        <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", config.color)}>
                                            <StatusIcon className="h-3 w-3 mr-1" />
                                            {config.label}
                                        </span>
                                    </div>
                                    <div className="space-y-1 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Date:</span>
                                            <span className="text-vapor-black dark:text-white">{formatDate(order.created_at)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Items:</span>
                                            <span className="text-vapor-black dark:text-white">{order.items?.length || 0}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Total:</span>
                                            <span className="font-bold text-vapor-black dark:text-white">${order.total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}
