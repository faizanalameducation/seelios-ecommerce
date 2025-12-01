import Link from "next/link";
import { Asterisk } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-vapor-black text-white py-12 px-6 border-t border-white/10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center mb-4">
                        <Asterisk className="h-6 w-6 text-white" />
                        <span className="ml-2 text-xl font-black tracking-tighter italic">Seelios</span>
                    </div>
                    <p className="text-gray-400 text-sm">
                        High-end streetwear for the modern era. Redefining style and comfort.
                    </p>
                </div>

                <div>
                    <h3 className="font-bold mb-4 uppercase tracking-wider">Shop</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="/new-featured" className="hover:text-white transition-colors">New & Featured</Link></li>
                        <li><Link href="/men" className="hover:text-white transition-colors">Men</Link></li>
                        <li><Link href="/women" className="hover:text-white transition-colors">Women</Link></li>
                        <li><Link href="/sale" className="hover:text-white transition-colors">Sale</Link></li>
                        <li><Link href="/new-arrivals" className="hover:text-white transition-colors">New Arrivals</Link></li>
                        <li><Link href="/accessories" className="hover:text-white transition-colors">Accessories</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold mb-4 uppercase tracking-wider">Support</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
                        <li><Link href="/returns" className="hover:text-white transition-colors">Returns</Link></li>
                        <li><Link href="/size-guide" className="hover:text-white transition-colors">Size Guide</Link></li>
                        <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    {/* Social section removed as per request */}
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-xs">
                &copy; {new Date().getFullYear()} Seelios Inc. All rights reserved.
            </div>
        </footer>
    );
}
