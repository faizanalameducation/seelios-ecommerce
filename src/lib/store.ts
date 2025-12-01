import { create } from 'zustand';
import { searchProducts } from './api';

export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string;
    tag?: string;
}

interface CartItem extends Product {
    quantity: number;
}

interface StoreState {
    cart: CartItem[];
    isCartOpen: boolean;
    searchQuery: string;
    searchResults: Product[];
    isSearching: boolean;
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    toggleCart: (isOpen: boolean) => void;
    clearCart: () => void;
    setSearchQuery: (query: string) => void;
    performSearch: (query: string) => Promise<void>;
    clearSearch: () => void;
}

export const useStore = create<StoreState>((set) => ({
    cart: [],
    isCartOpen: false,
    searchQuery: '',
    searchResults: [],
    isSearching: false,
    addToCart: (product) =>
        set((state) => {
            const existing = state.cart.find((item) => item.id === product.id);
            if (existing) {
                return {
                    cart: state.cart.map((item) =>
                        item.id === product.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                    isCartOpen: true,
                };
            }
            return { cart: [...state.cart, { ...product, quantity: 1 }], isCartOpen: true };
        }),
    removeFromCart: (productId) =>
        set((state) => ({
            cart: state.cart.filter((item) => item.id !== productId),
        })),
    toggleCart: (isOpen) => set({ isCartOpen: isOpen }),
    clearCart: () => set({ cart: [] }),
    setSearchQuery: (query) => set({ searchQuery: query }),
    performSearch: async (query) => {
        if (!query || query.trim() === '') {
            set({ searchResults: [], isSearching: false });
            return;
        }

        set({ isSearching: true });
        try {
            const results = await searchProducts(query);
            set({
                searchResults: results.map(p => ({
                    id: p.id,
                    name: p.name,
                    category: p.category,
                    price: p.price,
                    image: p.images?.[0] || p.image_url,
                    tag: p.tag
                })),
                isSearching: false
            });
        } catch (error) {
            console.error('Search error:', error);
            set({ searchResults: [], isSearching: false });
        }
    },
    clearSearch: () => set({ searchQuery: '', searchResults: [] }),
}));

