import { Navbar } from "@/components/storefront/Navbar";
import { Footer } from "@/components/storefront/Footer";

export default function HelpPage() {
    return (
        <main className="min-h-screen bg-white dark:bg-black selection:bg-vapor-accent selection:text-white">
            <Navbar />
            <div className="pt-24 pb-12 px-6 max-w-3xl mx-auto">
                <h1 className="text-4xl font-black tracking-tighter text-vapor-black dark:text-white mb-8 uppercase italic">
                    Help Center
                </h1>
                <div className="prose dark:prose-invert">
                    <p>How can we assist you today?</p>
                    {/* Add FAQ or help content here */}
                </div>
            </div>
            <Footer />
        </main>
    );
}
