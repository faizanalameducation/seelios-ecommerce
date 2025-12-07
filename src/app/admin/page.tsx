"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProducts, getOrders } from "@/lib/api";
import type { Product, Order } from "@/lib/api";
import { Package, ShoppingCart, DollarSign, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const [productsData, ordersData] = await Promise.all([
                    getProducts(),
                    getOrders()
                ]);
                setProducts(productsData);
                setOrders(ordersData);
            } catch (error) {
                console.error("Failed to load dashboard data:", error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-black tracking-tighter text-vapor-black dark:text-white mb-2">
                    Dashboard
                </h1>
                <p className="text-gray-500">Welcome to your admin dashboard</p>
            </div>

            {loading ? (
                <div className="text-gray-400">Loading...</div>
            ) : (
                <>
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-gray-200 dark:border-white/10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                                    <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-vapor-black dark:text-white mb-1">
                                {products.length}
                            </h3>
                            <p className="text-sm text-gray-500">Total Products</p>
                        </div>

                        <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-gray-200 dark:border-white/10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                                    <ShoppingCart className="h-6 w-6 text-green-600 dark:text-green-400" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-vapor-black dark:text-white mb-1">
                                {orders.length}
                            </h3>
                            <p className="text-sm text-gray-500">Total Orders</p>
                        </div>

                        <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-gray-200 dark:border-white/10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                                    <DollarSign className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-vapor-black dark:text-white mb-1">
                                ${totalRevenue.toFixed(2)}
                            </h3>
                            <p className="text-sm text-gray-500">Total Revenue</p>
                        </div>

                        <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-gray-200 dark:border-white/10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                                    <TrendingUp className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-vapor-black dark:text-white mb-1">
                                {orders.length > 0 ? `$${(totalRevenue / orders.length).toFixed(2)}` : '$0.00'}
                            </h3>
                            <p className="text-sm text-gray-500">Average Order Value</p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-gray-200 dark:border-white/10">
                        <h2 className="text-xl font-bold text-vapor-black dark:text-white mb-4">
                            Quick Actions
                        </h2>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/admin/products/new"
                                className="px-6 py-3 bg-vapor-black dark:bg-white text-white dark:text-black rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
                            >
                                Add New Product
                            </Link>
                            <Link
                                href="/admin/products"
                                className="px-6 py-3 border border-gray-300 dark:border-white/20 text-vapor-black dark:text-white rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                            >
                                View All Products
                            </Link>
                        </div>
                    </div>

                    {/* Recent Products */}
                    <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-gray-200 dark:border-white/10">
                        <h2 className="text-xl font-bold text-vapor-black dark:text-white mb-4">
                            Recent Products
                        </h2>
                        {products.length === 0 ? (
                            <p className="text-gray-500">No products yet. Add your first product to get started.</p>
                        ) : (
                            <div className="space-y-3">
                                {products.slice(0, 5).map((product) => (
                                    <div
                                        key={product.id}
                                        className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg transition-colors"
                                    >
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-gray-100 dark:bg-white/10 rounded overflow-hidden">
                                                {(product.images?.[0] || product.image_url) ? (
                                                    <img
                                                        src={product.images?.[0] || product.image_url}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                        <span className="text-lg">📷</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <h3 className="font-medium text-vapor-black dark:text-white">
                                                    {product.name}
                                                </h3>
                                                <p className="text-sm text-gray-500">{product.category}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-vapor-black dark:text-white">
                                                ${product.price.toFixed(2)}
                                            </p>
                                            <p className="text-sm text-gray-500">Stock: {product.stock}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Recent Orders */}
                    <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-gray-200 dark:border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-vapor-black dark:text-white">
                                Recent Orders
                            </h2>
                            <Link
                                href="/admin/orders"
                                className="text-sm text-gray-500 hover:text-vapor-black dark:hover:text-white transition-colors"
                            >
                                View all →
                            </Link>
                        </div>
                        {orders.length === 0 ? (
                            <p className="text-gray-500">No orders yet. Orders will appear here when customers make purchases.</p>
                        ) : (
                            <div className="space-y-3">
                                {orders.slice(0, 5).map((order) => (
                                    <div
                                        key={order.id}
                                        className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-white/5 rounded-lg transition-colors"
                                    >
                                        <div>
                                            <h3 className="font-medium text-vapor-black dark:text-white">
                                                Order #{order.id}
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                {order.items?.length || 0} item(s)
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-vapor-black dark:text-white">
                                                ${order.total.toFixed(2)}
                                            </p>
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400' :
                                                order.status === 'shipped' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400' :
                                                    order.status === 'processing' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' :
                                                        'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400'
                                                }`}>
                                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}
