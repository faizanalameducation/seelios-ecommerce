"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingCart, Menu, X, Store } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/products", label: "Products", icon: Package },
    { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const isActiveLink = (href: string) => {
        if (href === "/admin") {
            return pathname === "/admin";
        }
        return pathname.startsWith(href);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black">
            {/* Admin Header */}
            <header className="fixed top-0 w-full z-40 border-b border-gray-200 dark:border-white/10 bg-white dark:bg-black">
                <div className="px-4 md:px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4 md:space-x-8">
                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 -ml-2 text-gray-600 hover:text-vapor-black dark:text-gray-400 dark:hover:text-white"
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>

                        <Link href="/admin" className="font-black text-xl md:text-2xl tracking-tighter italic text-vapor-black dark:text-white">
                            Seelios Admin
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex space-x-6">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center space-x-2 text-sm font-medium transition-colors",
                                        isActiveLink(item.href)
                                            ? "text-vapor-black dark:text-white"
                                            : "text-gray-500 hover:text-vapor-black dark:text-gray-400 dark:hover:text-white"
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    <span>{item.label}</span>
                                </Link>
                            ))}
                        </nav>
                    </div>
                    <Link
                        href="/"
                        className="flex items-center space-x-2 text-sm text-gray-500 hover:text-vapor-black dark:hover:text-white transition-colors"
                    >
                        <Store className="h-4 w-4" />
                        <span className="hidden sm:inline">View Store</span>
                    </Link>
                </div>

                {/* Mobile Navigation Menu */}
                {mobileMenuOpen && (
                    <nav className="md:hidden border-t border-gray-200 dark:border-white/10 bg-white dark:bg-black">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={cn(
                                    "flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors",
                                    isActiveLink(item.href)
                                        ? "text-vapor-black dark:text-white bg-gray-50 dark:bg-white/5"
                                        : "text-gray-500 hover:text-vapor-black dark:text-gray-400 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5"
                                )}
                            >
                                <item.icon className="h-5 w-5" />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                )}
            </header>

            {/* Main Content */}
            <main className="pt-20 px-4 md:px-6 pb-12">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
