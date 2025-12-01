"use client";

import Link from "next/link";
import { ShoppingBag, Search, Menu, Asterisk, Loader2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export function Navbar() {
    const { cart, toggleCart, searchQuery, searchResults, isSearching, setSearchQuery, performSearch, clearSearch } = useStore();
    const cartCount = cart.length;
    const [showResults, setShowResults] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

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

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        setShowResults(value.length > 0);
    };

    const handleProductClick = (productId: number) => {
        clearSearch();
        setShowResults(false);
        router.push(`/product/${productId}`);
    };

    return (
        <nav className="fixed top-0 w-full z-40 border-b border-white/10 bg-white/80 backdrop-blur-md dark:bg-black/80 dark:border-white/10 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center cursor-pointer group">
                        <Asterisk className="h-8 w-8 text-vapor-black dark:text-white group-hover:rotate-180 transition-transform duration-500" />
                        <span className="ml-2 text-2xl font-black tracking-tighter italic text-vapor-black dark:text-white">
                            Seelios
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {["New & Featured", "Men", "Women", "Sale", "New Arrivals", "Accessories"].map((item) => (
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
                    <div className="flex items-center space-x-4">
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

                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleCart(true)}
                            className="relative hover:bg-gray-100 dark:hover:bg-white/10 rounded-full"
                        >
                            <ShoppingBag className="h-6 w-6 text-vapor-black dark:text-white" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-vapor-black dark:bg-white text-white dark:text-black text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-fade-in">
                                    {cartCount}
                                </span>
                            )}
                        </Button>

                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-6 w-6 text-vapor-black dark:text-white" />
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
