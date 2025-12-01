import { Navbar } from "@/components/storefront/Navbar";
import Link from "next/link";
import { LayoutDashboard, Package, ShoppingCart, Menu } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black">
            {/* Admin Header */}
            <header className="fixed top-0 w-full z-40 border-b border-gray-200 dark:border-white/10 bg-white dark:bg-black">
                <div className="px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-8">
                        <Link href="/" className="font-black text-2xl tracking-tighter italic text-vapor-black dark:text-white">
                            Seelios Admin
                        </Link>
                        <nav className="hidden md:flex space-x-6">
                            <Link
                                href="/admin"
                                className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-vapor-black dark:text-gray-400 dark:hover:text-white transition-colors"
                            >
                                <LayoutDashboard className="h-4 w-4" />
                                <span>Dashboard</span>
                            </Link>
                            <Link
                                href="/admin/products"
                                className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-vapor-black dark:text-gray-400 dark:hover:text-white transition-colors"
                            >
                                <Package className="h-4 w-4" />
                                <span>Products</span>
                            </Link>
                        </nav>
                    </div>
                    <Link
                        href="/"
                        className="text-sm text-gray-500 hover:text-vapor-black dark:hover:text-white transition-colors"
                    >
                        ← Back to Store
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="pt-20 px-6 pb-12">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
