"use client";

import { useState } from "react";
import { X, ShoppingBag, Minus, Plus } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export function CartDrawer() {
    const { cart, isCartOpen, toggleCart, removeFromCart } = useStore();
    const router = useRouter();

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleCheckout = () => {
        toggleCart(false);
        router.push("/checkout");
    };

    return (
        <div
            className={cn(
                "fixed inset-0 z-50 transition-opacity duration-300",
                isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => toggleCart(false)}
            />

            {/* Drawer Panel */}
            <div
                className={cn(
                    "absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-black shadow-2xl transform transition-transform duration-300 flex flex-col",
                    isCartOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <div className="p-6 flex items-center justify-between border-b border-gray-100 dark:border-white/10">
                    <h2 className="text-xl font-bold text-vapor-black dark:text-white">
                        Your Bag <span>({cart.length})</span>
                    </h2>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleCart(false)}
                        className="hover:bg-gray-100 dark:hover:bg-white/10 rounded-full"
                    >
                        <X className="h-6 w-6 text-vapor-black dark:text-white" />
                    </Button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <ShoppingBag className="h-16 w-16 mb-4 text-gray-300 dark:text-gray-700" />
                            <p className="text-lg font-medium">Your bag is empty.</p>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="flex space-x-4 animate-fade-in">
                                <div className="h-24 w-24 bg-gray-100 dark:bg-white/5 rounded-md overflow-hidden flex-shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-vapor-black dark:text-white">
                                                {item.name}
                                            </h3>
                                            <p className="font-medium text-vapor-black dark:text-white">
                                                ${item.price.toFixed(2)}
                                            </p>
                                        </div>
                                        <p className="text-gray-500 text-sm mt-1">{item.category}</p>
                                    </div>

                                    <div className="flex justify-between items-center mt-2">
                                        <div className="flex items-center space-x-2">
                                            <span className="text-sm text-gray-500">Qty: {item.quantity}</span>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-gray-400 hover:text-red-500 text-sm underline transition-colors"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-6 border-t border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5">
                    <div className="flex justify-between mb-4 text-lg font-bold text-vapor-black dark:text-white">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <Button
                        className="w-full bg-vapor-black dark:bg-white text-white dark:text-black py-6 rounded-full font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors text-lg"
                        disabled={cart.length === 0}
                        onClick={handleCheckout}
                    >
                        Checkout
                    </Button>
                    <p className="text-xs text-center text-gray-400 mt-4">
                        Free shipping on orders over $150
                    </p>
                </div>
            </div>
        </div>
    );
}
