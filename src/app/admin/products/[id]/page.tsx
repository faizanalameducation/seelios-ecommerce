"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getProductById, updateProduct, deleteProduct } from "@/lib/api";
import type { Product } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Plus, X, GripVertical, Image as ImageIcon, Trash2 } from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
    "Men's Shoes",
    "Women's Shoes",
    "Kids' Shoes",
    "Sports",
    "Running",
    "Basketball",
    "Casual",
    "Lifestyle",
    "Training"
];

const US_SIZES = ["US 7", "US 7.5", "US 8", "US 8.5", "US 9", "US 9.5", "US 10", "US 10.5", "US 11", "US 11.5", "US 12", "US 13"];

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        tag: "",
        stock: ""
    });
    const [images, setImages] = useState<string[]>([]);
    const [imageInput, setImageInput] = useState("");
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [dragIndex, setDragIndex] = useState<number | null>(null);
    const [categoryOpen, setCategoryOpen] = useState(false);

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
                        stock: product.stock.toString()
                    });
                    setImages(product.images || (product.image_url ? [product.image_url] : []));
                    setSelectedSizes(product.sizes || []);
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

        if (images.length === 0) {
            alert("Please add at least one image");
            return;
        }

        setIsSubmitting(true);

        try {
            await updateProduct(parseInt(params.id as string), {
                name: formData.name,
                description: formData.description,
                price: parseFloat(formData.price),
                category: formData.category || "Uncategorized",
                tag: formData.tag || undefined,
                stock: parseInt(formData.stock) || 0,
                image_url: images[0],
                images: images,
                sizes: selectedSizes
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

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
            return;
        }

        setIsDeleting(true);

        try {
            await deleteProduct(parseInt(params.id as string));
            alert("Product deleted successfully!");
            router.push("/admin/products");
        } catch (error) {
            console.error("Failed to delete product:", error);
            alert("Failed to delete product. Please try again.");
        } finally {
            setIsDeleting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const addImage = () => {
        if (!imageInput.trim()) return;
        if (images.length >= 5) {
            alert("Maximum 5 images allowed");
            return;
        }
        setImages([...images, imageInput.trim()]);
        setImageInput("");
    };

    const handleImagePaste = async (e: React.ClipboardEvent) => {
        const text = e.clipboardData.getData("text");
        if (text && (text.startsWith("http://") || text.startsWith("https://"))) {
            if (images.length >= 5) {
                alert("Maximum 5 images allowed");
                return;
            }
            setImages([...images, text.trim()]);
            e.preventDefault();
        }
    };

    const removeImage = (index: number) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const handleDragStart = (index: number) => {
        setDragIndex(index);
    };

    const handleDragOver = (e: React.DragEvent, index: number) => {
        e.preventDefault();
        if (dragIndex === null || dragIndex === index) return;

        const newImages = [...images];
        const draggedImage = newImages[dragIndex];
        newImages.splice(dragIndex, 1);
        newImages.splice(index, 0, draggedImage);
        setImages(newImages);
        setDragIndex(index);
    };

    const handleDragEnd = () => {
        setDragIndex(null);
    };

    const toggleSize = (size: string) => {
        if (selectedSizes.includes(size)) {
            setSelectedSizes(selectedSizes.filter(s => s !== size));
        } else {
            setSelectedSizes([...selectedSizes, size]);
        }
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

            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-vapor-black dark:text-white">
                    Edit Product
                </h1>
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="text-red-600 border-red-200 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                    <Trash2 className="h-4 w-4 mr-2" />
                    {isDeleting ? "Deleting..." : "Delete"}
                </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white dark:bg-white/5 p-4 md:p-6 rounded-lg border border-gray-200 dark:border-white/10 space-y-6">
                    {/* Product Name */}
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

                    {/* Description */}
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
                            className="w-full px-3 py-2 bg-white dark:bg-black border border-gray-300 dark:border-white/20 rounded-md focus:ring-2 focus:ring-vapor-black dark:focus:ring-white text-vapor-black dark:text-white"
                        />
                    </div>

                    {/* Price & Stock */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                    {/* Category Dropdown & Tag */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                                Category
                            </label>
                            <button
                                type="button"
                                onClick={() => setCategoryOpen(!categoryOpen)}
                                className="w-full px-3 py-2 text-left bg-white dark:bg-black border border-gray-300 dark:border-white/20 rounded-md focus:ring-2 focus:ring-vapor-black dark:focus:ring-white text-vapor-black dark:text-white"
                            >
                                {formData.category || "Select category..."}
                            </button>
                            {categoryOpen && (
                                <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-900 border border-gray-300 dark:border-white/20 rounded-md shadow-lg max-h-60 overflow-auto">
                                    {CATEGORIES.map((cat) => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => {
                                                setFormData({ ...formData, category: cat });
                                                setCategoryOpen(false);
                                            }}
                                            className="w-full px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-white/10 text-vapor-black dark:text-white transition-colors"
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            )}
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

                    {/* Images Section */}
                    <div>
                        <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                            Images (Max 5) <span className="text-red-500">*</span>
                        </label>
                        <p className="text-xs text-gray-500 mb-3">
                            Add image URLs or paste URLs directly. Drag to reorder. First image is the main thumbnail.
                        </p>

                        {/* Image Input */}
                        <div className="flex gap-2 mb-4">
                            <Input
                                type="url"
                                value={imageInput}
                                onChange={(e) => setImageInput(e.target.value)}
                                onPaste={handleImagePaste}
                                placeholder="Paste or enter image URL..."
                                className="flex-1"
                            />
                            <Button
                                type="button"
                                onClick={addImage}
                                disabled={images.length >= 5}
                                variant="outline"
                            >
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Image Grid */}
                        {images.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                                {images.map((url, index) => (
                                    <div
                                        key={index}
                                        draggable
                                        onDragStart={() => handleDragStart(index)}
                                        onDragOver={(e) => handleDragOver(e, index)}
                                        onDragEnd={handleDragEnd}
                                        className={`relative aspect-square bg-gray-100 dark:bg-white/10 rounded-lg overflow-hidden cursor-move border-2 ${dragIndex === index ? 'border-vapor-accent' : 'border-transparent'
                                            } ${index === 0 ? 'ring-2 ring-vapor-accent ring-offset-2' : ''}`}
                                    >
                                        <img
                                            src={url}
                                            alt={`Product ${index + 1}`}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">📷</text></svg>';
                                            }}
                                        />
                                        <div className="absolute top-1 left-1 bg-black/50 rounded p-1 cursor-grab">
                                            <GripVertical className="h-3 w-3 text-white" />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeImage(index)}
                                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                        {index === 0 && (
                                            <span className="absolute bottom-1 left-1 bg-vapor-accent text-white text-[10px] px-1.5 py-0.5 rounded">
                                                Main
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-32 bg-gray-50 dark:bg-white/5 rounded-lg border-2 border-dashed border-gray-300 dark:border-white/20">
                                <div className="text-center text-gray-500">
                                    <ImageIcon className="h-8 w-8 mx-auto mb-2" />
                                    <p className="text-sm">No images added</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sizes Section */}
                    <div>
                        <label className="block text-sm font-medium text-vapor-black dark:text-white mb-2">
                            Available Sizes (US)
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {US_SIZES.map((size) => (
                                <button
                                    key={size}
                                    type="button"
                                    onClick={() => toggleSize(size)}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${selectedSizes.includes(size)
                                            ? 'bg-vapor-black text-white dark:bg-white dark:text-black'
                                            : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                        {selectedSizes.length > 0 && (
                            <p className="text-xs text-gray-500 mt-2">
                                Selected: {selectedSizes.join(", ")}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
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
