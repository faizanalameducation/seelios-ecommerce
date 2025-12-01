import { Navbar } from "@/components/storefront/Navbar";
import { Footer } from "@/components/storefront/Footer";
import { ProductGrid } from "@/components/storefront/ProductGrid";

export default function NewFeaturedPage() {
    return (
        <main className="min-h-screen bg-white dark:bg-black selection:bg-vapor-accent selection:text-white">
            <Navbar />
            <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-vapor-black dark:text-white mb-8 uppercase italic">
                    New & Featured
                </h1>
                <ProductGrid />
            </div>
            <Footer />
        </main>
    );
}
