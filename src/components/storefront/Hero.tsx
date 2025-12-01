import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <header className="relative h-[85vh] flex items-center overflow-hidden mt-16">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070&auto=format&fit=crop"
                    className="w-full h-full object-cover grayscale opacity-90 hover:scale-105 transition-transform duration-[3s]"
                    alt="Hero Background"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white pt-20">
                <span className="text-vapor-accent font-bold tracking-wider uppercase mb-2 block animate-fade-in">
                    Just Dropped
                </span>
                <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-6 leading-[0.9] animate-slide-up">
                    AIR MAX <br /> PULSE.
                </h1>
                <p
                    className="text-lg md:text-xl max-w-lg mb-8 text-gray-200 font-medium animate-slide-up"
                    style={{ animationDelay: "0.1s" }}
                >
                    Pushing the boundaries of performance and style. Experience the new era of comfort.
                </p>
                <div
                    className="flex space-x-4 animate-slide-up"
                    style={{ animationDelay: "0.2s" }}
                >
                    <Button
                        asChild
                        className="bg-white text-black px-8 py-6 rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center group text-lg"
                    >
                        <Link href="#product-grid">
                            Shop Now
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}
