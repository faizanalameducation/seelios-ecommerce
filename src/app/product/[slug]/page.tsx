"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/storefront/Navbar";
import { Footer } from "@/components/storefront/Footer";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { ShoppingBag } from "lucide-react";
import { useParams } from "next/navigation";
import { getProductById } from "@/lib/api";

export default function ProductPage() {
    const params = useParams();
    const { addToCart, toggleCart } = useStore();
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [currentImage, setCurrentImage] = useState(0);
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadProduct() {
            if (params.slug) {
                try {
                    const data = await getProductById(params.slug as string);
                    if (data) {
                        setProduct(data);
                    }
                } catch (error) {
                    console.error("Failed to load product:", error);
                } finally {
                    setLoading(false);
                }
            }
        }

        loadProduct();
    }, [params.slug]);

    const handleAddToCart = () => {
        if (!selectedSize && product.sizes.length > 1) {
            alert("Please select a size");
            return;
        }
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            category: product.category,
        });
        toggleCart(true);
    };

    return (
        <main className="min-h-screen bg-white dark:bg-black selection:bg-vapor-accent selection:text-white">
            <Navbar />

            {loading ? (
                <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto flex justify-center items-center min-h-[60vh]">
                    <div className="text-gray-400 text-lg">Loading product...</div>
                </div>
            ) : !product ? (
                <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto flex justify-center items-center min-h-[60vh]">
                    <div className="text-gray-400 text-lg">Product not found.</div>
                </div>
            ) : (
                <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Image Gallery */}
                        <div className="space-y-4">
                            <div className="aspect-square bg-gray-100 dark:bg-white/5 rounded-lg overflow-hidden relative">
                                <img
                                    src={product.images?.[currentImage] || product.image_url}
                                    alt={product.name}
                                    className="w-full h-full object-cover object-center"
                                />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                {(product.images || [product.image_url]).map((img: string, idx: number) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentImage(idx)}
                                        className={`aspect-square bg-gray-100 dark:bg-white/5 rounded-lg overflow-hidden border-2 transition-colors ${currentImage === idx
                                            ? "border-vapor-black dark:border-white"
                                            : "border-transparent"
                                            }`}
                                    >
                                        <img
                                            src={img}
                                            alt={`${product.name} view ${idx + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="flex flex-col h-full">
                            <div className="mb-8">
                                <h2 className="text-sm font-bold text-vapor-accent uppercase tracking-wider mb-2">
                                    {product.category}
                                </h2>
                                <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-vapor-black dark:text-white mb-4 italic">
                                    {product.name}
                                </h1>
                                <p className="text-2xl font-medium text-vapor-black dark:text-white">
                                    ${product.price.toFixed(2)}
                                </p>
                            </div>

                            <div className="prose dark:prose-invert mb-8">
                                <p>{product.description}</p>
                            </div>

                            <div className="mb-8">
                                <h3 className="font-bold text-vapor-black dark:text-white mb-4">
                                    Select Size
                                </h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {(product.sizes || []).map((size: string) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`py-3 px-4 rounded-md border font-medium transition-all ${selectedSize === size
                                                ? "bg-vapor-black dark:bg-white text-white dark:text-black border-vapor-black dark:border-white"
                                                : "bg-transparent border-gray-200 dark:border-white/20 text-vapor-black dark:text-white hover:border-vapor-black dark:hover:border-white"
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-auto sticky bottom-6 z-10 lg:static">
                                <Button
                                    onClick={handleAddToCart}
                                    className="w-full bg-vapor-black dark:bg-white text-white dark:text-black py-8 rounded-full font-bold text-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all shadow-xl"
                                >
                                    <ShoppingBag className="mr-2 h-6 w-6" />
                                    Add to Cart
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </main>
    );
}
