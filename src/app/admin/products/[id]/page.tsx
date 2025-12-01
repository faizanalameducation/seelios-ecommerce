"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getProductById, updateProduct } from "@/lib/api";
import type { Product } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        tag: "",
        stock: "",
        image_url: "",
        images: "",
        sizes: ""
    });

    useEffect(() => {
        async function loadProduct() {
            try {
                const product = await getProductById(params.id as string);
                if (product) {
                    setFormData({
                        name: product.name,
                        description: product.description || "",
                        price: product.price.toString(),
                        category: product.category || "",
                        tag: product.tag || "",
                        stock: product.stock.toString(),
                        image_url: product.image_url || "",
                        images: (product.images || []).join(", "),
                        sizes: (product.sizes || []).join(", ")
                    });
                }
            } catch (error) {
                console.error("Failed to load product:", error);
            } finally {
                setLoading(false);
            }
        }

        loadProduct();
    }, [params.id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.price) {
            alert("Please fill in required fields (Name and Price)");
            return;
        }

        setIsSubmitting(true);

        try {
            const imagesArray = formData.images
                ? formData.images.split(",").map(url => url.trim())
                : formData.image_url ? [formData.image_url] : [];

            const sizesArray = formData.sizes
                ? formData.sizes.split(",").map(size => size.trim())
                : [];

            await updateProduct(parseInt(params.id as string), {
                name: formData.name,
                description: formData.description,
                price: parseFloat(formData.price),
                category: formData.category || "Uncategorized",
                tag: formData.tag || undefined,
                stock: parseInt(formData.stock) || 0,
                image_url: formData.image_url || imagesArray[0] || "",
                images: imagesArray,
                sizes: sizesArray
            } as Partial<Product>);

            alert("Product updated successfully!");
            router.push("/admin/products");
        } catch (error) {
            console.error("Failed to update product:", error);
            alert("Failed to update product. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    if (loading) {
        return (
            <div className="text-gray-400">Loading product...</div>
        );
    }

    return (
        <div className="max-w-3xl">
            <Link
                href="/admin/products"
                className="inline-flex items-center text-gray-500 hover:text-vapor-black dark:hover:text-white mb-6 transition-colors"
            >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Products
            </Link>

            <h1 className="text-4xl font-black tracking-tighter text-vapor-black dark:text-white mb-8">
                Edit Product
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white dark:bg-white/5 p-6 rounded-lg border border-gray-200 dark:border-white/10 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                            Product Name <span className="text-red-500">*</span>
                        </label>
                        <Input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Air Max Pulse"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter product description..."
                            rows={4}
                            className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-300 dark:border-white/20 rounded-md focus:ring-2 focus:ring-vapor-black dark:focus:ring-white"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                Price <span className="text-red-500">*</span>
                            </label>
                            <Input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="139.99"
                                step="0.01"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                Stock
                            </label>
                            <Input
                                type="number"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                placeholder="50"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                Category
                            </label>
                            <Input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="Men's Shoes"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                Tag
                            </label>
                            <Input
                                type="text"
                                name="tag"
                                value={formData.tag}
                                onChange={handleChange}
                                placeholder="Best Seller"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                            Main Image URL
                        </label>
                        <Input
                            type="url"
                            name="image_url"
                            value={formData.image_url}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                            Additional Images (comma-separated URLs)
                        </label>
                        <Input
                            type="text"
                            name="images"
                            value={formData.images}
                            onChange={handleChange}
                            placeholder="url1, url2, url3"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Separate multiple image URLs with commas
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                            Sizes (comma-separated)
                        </label>
                        <Input
                            type="text"
                            name="sizes"
                            value={formData.sizes}
                            onChange={handleChange}
                            placeholder="US 7, US 8, US 9, US 10"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            e.g., "S, M, L, XL" or "US 7, US 8, US 9"
                        </p>
                    </div>
                </div>

                <div className="flex space-x-4">
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-vapor-black dark:bg-white text-white dark:text-black px-8 py-6 rounded-lg font-bold hover:bg-gray-800 dark:hover:bg-gray-200"
                    >
                        {isSubmitting ? "Updating..." : "Update Product"}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.push("/admin/products")}
                        className="px-8 py-6 rounded-lg font-medium"
                    >
                        Cancel
                    </Button>
                </div>
            </form>
        </div>
    );
}
