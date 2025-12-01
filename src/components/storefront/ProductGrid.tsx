"use client";

import { useState, useEffect } from "react";
import { ProductCard } from "./ProductCard";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProducts } from "@/lib/api";
import type { Product } from "@/lib/api";

export function ProductGrid() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadProducts() {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error("Failed to load products:", error);
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    return (
        <section id="product-grid" className="max-w-7xl mx-auto px-6 py-20">
            <div className="flex justify-between items-end mb-10">
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-vapor-black dark:text-white">
                    TRENDING NOW
                </h2>
                <div className="hidden md:flex space-x-2">
                    <Button variant="outline" size="icon" className="rounded-full">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full">
                        <ArrowRight className="h-5 w-5" />
                    </Button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="text-gray-400 text-lg">Loading products...</div>
                </div>
            ) : products.length === 0 ? (
                <div className="flex justify-center items-center py-20">
                    <div className="text-gray-400 text-lg">No products available.</div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={{
                                id: product.id,
                                name: product.name,
                                category: product.category,
                                price: product.price,
                                image: product.images?.[0] || product.image_url,
                                tag: product.tag
                            }}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
