"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/storefront/Navbar";
import { Footer } from "@/components/storefront/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Package } from "lucide-react";

function OrderSuccessContent() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get("orderId");
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        setShowConfetti(true);
        const timer = setTimeout(() => setShowConfetti(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="pt-24 pb-12 px-6 max-w-3xl mx-auto">
            <div className="text-center">
                {/* Success Icon */}
                <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full mb-8 animate-fade-in">
                    <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                </div>

                <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-vapor-black dark:text-white mb-4">
                    ORDER CONFIRMED!
                </h1>

                <p className="text-xl text-gray-500 mb-8">
                    Thank you for your order. We've received your order and will begin processing it shortly.
                </p>

                {orderId && (
                    <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-lg mb-8 inline-block">
                        <div className="flex items-center space-x-3">
                            <Package className="h-5 w-5 text-vapor-accent" />
                            <div className="text-left">
                                <p className="text-sm text-gray-500">Order Number</p>
                                <p className="text-lg font-bold text-vapor-black dark:text-white">
                                    #{orderId}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg mb-8 text-left">
                    <h2 className="font-bold text-vapor-black dark:text-white mb-3">What's Next?</h2>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                        <li className="flex items-start">
                            <span className="text-vapor-accent mr-2">✓</span>
                            <span>You'll receive an email confirmation shortly</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-vapor-accent mr-2">✓</span>
                            <span>We'll send you tracking information once your order ships</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-vapor-accent mr-2">✓</span>
                            <span>Estimated delivery: 3-5 business days</span>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/">
                        <Button className="bg-vapor-black dark:bg-white text-white dark:text-black px-8 py-6 rounded-full font-bold hover:bg-gray-800 dark:hover:bg-gray-200">
                            Continue Shopping
                        </Button>
                    </Link>
                </div>

                <p className="text-sm text-gray-400 mt-8 italic">
                    * This is a demo checkout. No actual order has been placed.
                </p>
            </div>
        </div>
    );
}

export default function OrderSuccessPage() {
    return (
        <main className="min-h-screen bg-white dark:bg-black">
            <Navbar />
            <Suspense fallback={
                <div className="pt-24 pb-12 px-6 max-w-3xl mx-auto flex justify-center items-center min-h-[60vh]">
                    <div className="text-gray-400 text-lg">Loading...</div>
                </div>
            }>
                <OrderSuccessContent />
            </Suspense>
            <Footer />
        </main>
    );
}
