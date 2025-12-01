import { Navbar } from "@/components/storefront/Navbar";
import { Hero } from "@/components/storefront/Hero";
import { ProductGrid } from "@/components/storefront/ProductGrid";
import { Footer } from "@/components/storefront/Footer";
import { CartDrawer } from "@/components/storefront/CartDrawer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black selection:bg-vapor-accent selection:text-white">
      <Navbar />
      <Hero />
      <ProductGrid />

      {/* Marketing Section */}
      <section className="bg-vapor-black text-white py-24 px-6 mb-20">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-gray-500 font-bold tracking-widest uppercase mb-4 block">
            Membership
          </span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">
            BECOME A MEMBER
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Sign up for free. Join the community to never miss a drop.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
              Join Us
            </button>
            <button className="bg-transparent border border-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <CartDrawer />
    </main>
  );
}
