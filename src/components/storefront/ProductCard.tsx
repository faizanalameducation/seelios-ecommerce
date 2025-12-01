"use client";

import { Plus } from "lucide-react";
import { useStore, Product } from "@/lib/store";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useStore();

    return (
        <div className="group cursor-pointer">
            <div className="relative bg-gray-100 dark:bg-white/5 aspect-square mb-4 overflow-hidden rounded-md">
                <Link href={`/product/${product.id}`}>
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                </Link>
                {product.tag && (
                    <span className="absolute top-4 left-4 bg-white dark:bg-black text-black dark:text-white px-3 py-1 text-xs font-bold uppercase tracking-wider">
                        {product.tag}
                    </span>
                )}
                <Button
                    size="icon"
                    onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                    }}
                    className="absolute bottom-4 right-4 bg-white dark:bg-black text-black dark:text-white rounded-full shadow-lg translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-vapor-black hover:text-white dark:hover:bg-white dark:hover:text-black z-10 h-12 w-12"
                >
                    <Plus className="h-6 w-6" />
                </Button>
            </div>
            <Link href={`/product/${product.id}`}>
                <h3 className="text-lg font-bold text-vapor-black dark:text-white hover:text-vapor-accent transition-colors">{product.name}</h3>
            </Link>
            <p className="text-gray-500 text-sm mb-1">{product.category}</p>
            <p className="font-medium text-vapor-black dark:text-white">${product.price}</p>
        </div>
    );
}
