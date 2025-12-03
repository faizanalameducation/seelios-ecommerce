"use client";

import Link from "next/link";
import { ShoppingBag, Search, Menu, Asterisk, Loader2, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { createPortal } from "react-dom";

export function Navbar() {
    const { cart, toggleCart, searchQuery, searchResults, isSearching, setSearchQuery, performSearch, clearSearch } = useStore();
    const cartCount = cart.length;
    const [showResults, setShowResults] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchQuery) {
                performSearch(searchQuery);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery, performSearch]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowResults(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setMobileMenuOpen(false);
        setMobileSearchOpen(false);
    }, [pathname]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        setShowResults(value.length > 0);
    };

    const handleProductClick = (productId: number) => {
        clearSearch();
        setShowResults(false);
        setMobileSearchOpen(false);
        router.push(`/product/${productId}`);
    };

    const menuItems = ["New & Featured", "Men", "Women", "Sale", "New Arrivals", "Accessories"];

    return (
        <nav className="fixed top-0 w-full z-40 border-b border-white/10 bg-white/80 backdrop-blur-md dark:bg-black/80 dark:border-white/10 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center cursor-pointer group">
                        <Asterisk className="h-7 w-7 sm:h-8 sm:w-8 text-vapor-black dark:text-white group-hover:rotate-180 transition-transform duration-500" />
                        <span className="ml-2 text-xl sm:text-2xl font-black tracking-tighter italic text-vapor-black dark:text-white">
                            Seelios
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {menuItems.map((item) => (
                            <Link
                                key={item}
                                href={`/${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                                className="text-sm font-bold text-vapor-black dark:text-gray-300 hover:text-vapor-accent dark:hover:text-white transition-colors uppercase tracking-wide"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 sm:space-x-4">
                        {/* Desktop Search */}
                        <div ref={searchRef} className="relative hidden sm:block group">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 group-hover:text-vapor-black dark:group-hover:text-white transition-colors" />
                            <Input
                                type="text"
                                placeholder="Search"
                                value={searchQuery}
                                onChange={handleSearchChange}
                                onFocus={() => searchQuery && setShowResults(true)}
                                className="bg-gray-100 dark:bg-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-vapor-black dark:focus:ring-white w-40 group-hover:w-60 transition-all duration-300 border-none"
                            />
                            {isSearching && (
                                <Loader2 className="absolute right-3 top-2.5 h-4 w-4 animate-spin text-gray-400" />
                            )}

                            {/* Search Results Dropdown */}
                            {showResults && searchQuery && (
                                <div className="absolute top-full mt-2 w-80 bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg shadow-2xl max-h-96 overflow-y-auto">
                                    {searchResults.length > 0 ? (
                                        <div className="p-2">
                                            {searchResults.map((product) => (
                                                <button
                                                    key={product.id}
                                                    onClick={() => handleProductClick(product.id)}
                                                    className="w-full flex items-center space-x-3 p-3 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors text-left"
                                                >
                                                    <div className="w-16 h-16 bg-gray-100 dark:bg-white/5 rounded flex-shrink-0 overflow-hidden">
                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="font-bold text-sm text-vapor-black dark:text-white truncate">
                                                            {product.name}
                                                        </h4>
                                                        <p className="text-xs text-gray-500">{product.category}</p>
                                                        <p className="text-sm font-medium text-vapor-black dark:text-white">
                                                            ${product.price.toFixed(2)}
                                                        </p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    ) : !isSearching ? (
                                        <div className="p-8 text-center text-gray-500">
                                            <p className="text-sm">No products found for "{searchQuery}"</p>
                                        </div>
                                    ) : null}
                                </div>
                            )}
                        </div>

                        {/* Mobile Search Button */}
                        <button
                            type="button"
                            onClick={() => {
                                setMobileSearchOpen(!mobileSearchOpen);
                                setMobileMenuOpen(false); // Close menu when opening search
                            }}
                            aria-label="Toggle search"
                            className="sm:hidden p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                        >
                            <Search className="h-5 w-5 text-vapor-black dark:text-white" />
                        </button>

                        {/* Cart Button */}
                        <button
                            type="button"
                            onClick={() => toggleCart(true)}
                            aria-label="Open cart"
                            className="relative p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                        >
                            <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6 text-vapor-black dark:text-white" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-vapor-black dark:bg-white text-white dark:text-black text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-fade-in">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setMobileMenuOpen(!mobileMenuOpen);
                                setMobileSearchOpen(false); // Close search when opening menu
                            }}
                            aria-label="Toggle mobile menu"
                            className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                        >
                            <Menu className="h-5 w-5 text-vapor-black dark:text-white" />
                        </button>
                    </div>
                </div>

                {/* Mobile Search Bar */}
                {mobileSearchOpen && (
                    <div className="sm:hidden py-3 border-t border-gray-200 dark:border-white/10 relative z-50">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                            <Input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={handleSearchChange}
                                onFocus={() => searchQuery && setShowResults(true)}
                                className="w-full pl-10 pr-4 py-2 text-sm"
                                autoFocus
                            />
                            {isSearching && (
                                <Loader2 className="absolute right-3 top-2.5 h-4 w-4 animate-spin text-gray-400" />
                            )}

                            {/* Mobile Search Results */}
                            {showResults && searchQuery && searchResults.length > 0 && (
                                <div className="mt-2 space-y-2 max-h-64 overflow-y-auto">
                                    {searchResults.map((product) => (
                                        <button
                                            key={product.id}
                                            onClick={() => handleProductClick(product.id)}
                                            className="w-full flex items-center space-x-3 p-3 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors text-left"
                                        >
                                            <div className="w-14 h-14 bg-gray-100 dark:bg-white/5 rounded flex-shrink-0 overflow-hidden">
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-bold text-sm text-vapor-black dark:text-white truncate">
                                                    {product.name}
                                                </h4>
                                                <p className="text-xs text-gray-500">{product.category}</p>
                                                <p className="text-sm font-medium text-vapor-black dark:text-white">
                                                    ${product.price.toFixed(2)}
                                                </p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Mobile Menu Drawer - Rendered via Portal */}
            {mounted && mobileMenuOpen && createPortal(
                <div className="md:hidden fixed inset-0 z-[100]" style={{ top: '64px' }}>
                    <div
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                    <div className="absolute right-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-2xl overflow-y-auto animate-slide-in-right">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-lg font-black text-vapor-black dark:text-white">MENU</h2>
                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                                    aria-label="Close menu"
                                >
                                    <X className="h-5 w-5 text-vapor-black dark:text-white" />
                                </button>
                            </div>
                            <nav className="space-y-1">
                                {menuItems.map((item) => (
                                    <Link
                                        key={item}
                                        href={`/${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block text-sm font-bold text-vapor-black dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors uppercase tracking-wide py-3 px-4 rounded-lg"
                                    >
                                        {item}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </nav>
    );
}
