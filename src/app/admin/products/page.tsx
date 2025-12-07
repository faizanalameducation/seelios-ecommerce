"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getProducts, deleteProduct } from "@/lib/api";
import type { Product } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        loadProducts();
    }, []);

    useEffect(() => {
        if (searchQuery) {
            setFilteredProducts(
                products.filter((p) =>
                    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.category.toLowerCase().includes(searchQuery.toLowerCase())
                )
            );
        } else {
            setFilteredProducts(products);
        }
    }, [searchQuery, products]);

    async function loadProducts() {
        try {
            const data = await getProducts();
            setProducts(data);
            setFilteredProducts(data);
        } catch (error) {
            console.error("Failed to load products:", error);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id: number, name: string) {
        if (!confirm(`Are you sure you want to delete "${name}"?`)) {
            return;
        }

        try {
            await deleteProduct(id);
            await loadProducts();
        } catch (error) {
            console.error("Failed to delete product:", error);
            alert("Failed to delete product");
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-vapor-black dark:text-white mb-2">
                        Products
                    </h1>
                    <p className="text-gray-500">Manage your product inventory</p>
                </div>
                <Link href="/admin/products/new">
                    <Button className="bg-vapor-black dark:bg-white text-white dark:text-black">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Product
                    </Button>
                </Link>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Products Table */}
            {loading ? (
                <div className="text-gray-400">Loading products...</div>
            ) : (
                <>
                    <div className="hidden md:block bg-white dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 dark:bg-white/10 border-b border-gray-200 dark:border-white/10">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Product
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Category
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Price
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Stock
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Tag
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                                    {filteredProducts.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                                                {searchQuery ? `No products found for "${searchQuery}"` : "No products yet. Add your first product to get started."}
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredProducts.map((product) => (
                                            <tr
                                                key={product.id}
                                                className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="w-12 h-12 bg-gray-100 dark:bg-white/10 rounded overflow-hidden flex-shrink-0">
                                                            {(product.images?.[0] || product.image_url) ? (
                                                                <img
                                                                    src={product.images?.[0] || product.image_url}
                                                                    alt={product.name}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                                    <span className="text-lg">📷</span>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <span className="font-medium text-vapor-black dark:text-white">
                                                            {product.name}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {product.category}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-vapor-black dark:text-white">
                                                    ${product.price.toFixed(2)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {product.stock}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {product.tag ? (
                                                        <span className="px-2 py-1 text-xs font-medium bg-vapor-accent/10 text-vapor-accent rounded">
                                                            {product.tag}
                                                        </span>
                                                    ) : (
                                                        <span className="text-gray-400">-</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <div className="flex justify-end space-x-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => router.push(`/admin/products/${product.id}`)}
                                                            className="hover:bg-gray-100 dark:hover:bg-white/10"
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleDelete(product.id, product.name)}
                                                            className="hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Mobile Card View */}
                    <div className="md:hidden space-y-4">
                        {filteredProducts.length === 0 ? (
                            <div className="bg-white dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10 p-8 text-center text-gray-500">
                                {searchQuery ? `No products found for "${searchQuery}"` : "No products yet. Add your first product to get started."}
                            </div>
                        ) : (
                            filteredProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10 p-4"
                                >
                                    <div className="flex items-start space-x-4">
                                        <div className="w-20 h-20 bg-gray-100 dark:bg-white/10 rounded overflow-hidden flex-shrink-0">
                                            {(product.images?.[0] || product.image_url) ? (
                                                <img
                                                    src={product.images?.[0] || product.image_url}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                    <span className="text-2xl">📷</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold text-vapor-black dark:text-white truncate">
                                                {product.name}
                                            </h3>
                                            <p className="text-sm text-gray-500">{product.category}</p>
                                            <div className="flex items-center space-x-3 mt-1">
                                                <span className="font-bold text-vapor-black dark:text-white">
                                                    ${product.price.toFixed(2)}
                                                </span>
                                                <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                                            </div>
                                            {product.tag && (
                                                <span className="inline-block mt-2 px-2 py-1 text-xs font-medium bg-vapor-accent/10 text-vapor-accent rounded">
                                                    {product.tag}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-gray-200 dark:border-white/10">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => router.push(`/admin/products/${product.id}`)}
                                        >
                                            <Pencil className="h-4 w-4 mr-2" />
                                            Edit
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(product.id, product.name)}
                                            className="text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/20"
                                        >
                                            <Trash2 className="h-4 w-4 mr-2" />
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </>
            )}
        </div>
    );
}
