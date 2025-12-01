import { Navbar } from "@/components/storefront/Navbar";
import { Footer } from "@/components/storefront/Footer";

export default function ReturnsPage() {
    return (
        <main className="min-h-screen bg-white dark:bg-black selection:bg-vapor-accent selection:text-white">
            <Navbar />
            <div className="pt-24 pb-12 px-6 max-w-3xl mx-auto">
                <h1 className="text-4xl font-black tracking-tighter text-vapor-black dark:text-white mb-8 uppercase italic">
                    Returns & Exchanges
                </h1>
                <div className="prose dark:prose-invert">
                    <p>Our return policy is simple and hassle-free.</p>
                    {/* Add return policy content here */}
                </div>
            </div>
            <Footer />
        </main>
    );
}
