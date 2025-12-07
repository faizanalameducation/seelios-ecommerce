"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Navbar } from "@/components/storefront/Navbar";
import { Footer } from "@/components/storefront/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createOrder } from "@/lib/api";
import { ArrowLeft, CreditCard, Truck } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
    const { cart, clearCart } = useStore();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        city: "",
        state: "",
        zip: "",
        paymentMethod: "card"
    });

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 150 ? 0 : 15;
    const total = subtotal + shipping;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.address || !formData.city || !formData.state || !formData.zip) {
            alert("Please fill in all shipping information");
            return;
        }

        setIsProcessing(true);

        try {
            // Create order in Supabase
            const order = await createOrder({
                total,
                status: "pending",
                items: cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    image: item.image
                })),
                shipping_info: {
                    name: formData.name,
                    email: formData.email,
                    address: formData.address,
                    city: formData.city,
                    state: formData.state,
                    zip: formData.zip
                },
                payment_method: formData.paymentMethod
            });

            clearCart();
            router.push(`/checkout/success?orderId=${order?.id || 'confirmed'}`);
        } catch (error) {
            console.error("Order creation error:", error);
            // Still proceed with order (demo mode)
            const fallbackId = Math.floor(100000 + Math.random() * 900000);
            clearCart();
            router.push(`/checkout/success?orderId=${fallbackId}`);
        } finally {
            setIsProcessing(false);
        }
    };

    if (cart.length === 0) {
        return (
            <main className="min-h-screen bg-white dark:bg-black">
                <Navbar />
                <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
                    <h1 className="text-4xl font-black text-vapor-black dark:text-white mb-4">Your cart is empty</h1>
                    <p className="text-gray-500 mb-8">Add some items to get started</p>
                    <Link href="/">
                        <Button className="bg-vapor-black dark:bg-white text-white dark:text-black">
                            Continue Shopping
                        </Button>
                    </Link>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white dark:bg-black">
            <Navbar />
            <div className="pt-20 sm:pt-24 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
                <Link href="/" className="inline-flex items-center text-gray-500 hover:text-vapor-black dark:hover:text-white mb-6 sm:mb-8 transition-colors text-sm sm:text-base">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Continue Shopping
                </Link>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-vapor-black dark:text-white mb-8 sm:mb-12">
                    CHECKOUT
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Checkout Form */}
                    <div className="space-y-8">
                        {/* Shipping Information */}
                        <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-lg">
                            <div className="flex items-center mb-6">
                                <Truck className="h-5 w-5 mr-2 text-vapor-accent" />
                                <h2 className="text-xl font-bold text-vapor-black dark:text-white">
                                    Shipping Information
                                </h2>
                            </div>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                        Full Name
                                    </label>
                                    <Input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="John Doe"
                                        required
                                        className="w-full"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                        Email
                                    </label>
                                    <Input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="john@example.com"
                                        required
                                        className="w-full"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                        Address
                                    </label>
                                    <Input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        placeholder="123 Main St"
                                        required
                                        className="w-full"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                            City
                                        </label>
                                        <Input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            placeholder="New York"
                                            required
                                            className="w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                            State
                                        </label>
                                        <Input
                                            type="text"
                                            name="state"
                                            value={formData.state}
                                            onChange={handleInputChange}
                                            placeholder="NY"
                                            required
                                            className="w-full"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                        ZIP Code
                                    </label>
                                    <Input
                                        type="text"
                                        name="zip"
                                        value={formData.zip}
                                        onChange={handleInputChange}
                                        placeholder="10001"
                                        required
                                        className="w-full"
                                    />
                                </div>
                            </form>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-lg">
                            <div className="flex items-center mb-6">
                                <CreditCard className="h-5 w-5 mr-2 text-vapor-accent" />
                                <h2 className="text-xl font-bold text-vapor-black dark:text-white">
                                    Payment Method
                                </h2>
                            </div>
                            <div className="space-y-3">
                                {["card", "paypal", "apple-pay"].map((method) => (
                                    <label
                                        key={method}
                                        className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors hover:border-vapor-black dark:hover:border-white"
                                        style={{
                                            borderColor: formData.paymentMethod === method ? "var(--vapor-black)" : "var(--gray-200)"
                                        }}
                                    >
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value={method}
                                            checked={formData.paymentMethod === method}
                                            onChange={handleInputChange}
                                            className="mr-3"
                                        />
                                        <span className="font-medium text-vapor-black dark:text-white capitalize">
                                            {method.replace("-", " ")}
                                        </span>
                                    </label>
                                ))}
                            </div>
                            <p className="text-sm text-gray-500 mt-4 italic">
                                * This is a dummy checkout. No actual payment will be processed.
                            </p>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div>
                        <div className="bg-gray-50 dark:bg-white/5 p-4 sm:p-6 rounded-lg lg:sticky lg:top-24">
                            <h2 className="text-lg sm:text-xl font-bold text-vapor-black dark:text-white mb-4 sm:mb-6">
                                Order Summary
                            </h2>
                            <div className="space-y-4 mb-6">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex space-x-4">
                                        <div className="w-20 h-20 bg-gray-200 dark:bg-white/10 rounded overflow-hidden flex-shrink-0">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-sm text-vapor-black dark:text-white">
                                                {item.name}
                                            </h3>
                                            <p className="text-xs text-gray-500">{item.category}</p>
                                            <p className="text-sm text-vapor-black dark:text-white mt-1">
                                                Qty: {item.quantity} × ${item.price.toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-gray-200 dark:border-white/10 pt-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Subtotal</span>
                                    <span className="text-vapor-black dark:text-white font-medium">
                                        ${subtotal.toFixed(2)}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Shipping</span>
                                    <span className="text-vapor-black dark:text-white font-medium">
                                        {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                                    </span>
                                </div>
                                <div className="flex justify-between text-lg font-bold border-t border-gray-200 dark:border-white/10 pt-2 mt-2">
                                    <span className="text-vapor-black dark:text-white">Total</span>
                                    <span className="text-vapor-black dark:text-white">
                                        ${total.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            <Button
                                onClick={handleSubmit}
                                disabled={isProcessing}
                                className="w-full mt-6 bg-vapor-black dark:bg-white text-white dark:text-black py-6 rounded-full font-bold text-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
                            >
                                {isProcessing ? "Processing..." : "Place Order"}
                            </Button>

                            {subtotal < 150 && (
                                <p className="text-xs text-center text-gray-500 mt-4">
                                    Add ${(150 - subtotal).toFixed(2)} more for free shipping
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
