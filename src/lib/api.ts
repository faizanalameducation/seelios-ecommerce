import { supabase, supabaseAdmin } from './supabase';

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
    image_url: string;
    images: string[];
    sizes: string[];
    tag?: string;
    stock: number;
    created_at: string;
}

export interface Order {
    id?: number;
    user_id?: string;
    total: number;
    status: string;
    items: {
        id: number;
        name: string;
        price: number;
        quantity: number;
        image: string;
    }[];
    shipping_info: {
        name: string;
        email: string;
        address: string;
        city: string;
        state: string;
        zip: string;
    };
    payment_method: string;
    created_at?: string;
}

// Product API Functions
export async function getProducts(): Promise<Product[]> {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching products:', error);
        throw error;
    }

    return data || [];
}

export async function getProductById(id: number | string): Promise<Product | null> {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching product:', error);
        return null;
    }

    return data;
}

export async function searchProducts(query: string): Promise<Product[]> {
    if (!query || query.trim() === '') {
        return [];
    }

    const { data, error } = await supabase
        .from('products')
        .select('*')
        .or(`name.ilike.%${query}%,description.ilike.%${query}%,category.ilike.%${query}%`)
        .limit(10);

    if (error) {
        console.error('Error searching products:', error);
        throw error;
    }

    return data || [];
}

// Admin Product Functions
export async function createProduct(product: Omit<Product, 'id' | 'created_at'>): Promise<Product | null> {
    const { data, error } = await supabaseAdmin
        .from('products')
        .insert([product])
        .select()
        .single();

    if (error) {
        console.error('Error creating product:', error);
        throw error;
    }

    return data;
}

export async function updateProduct(id: number, updates: Partial<Product>): Promise<Product | null> {
    const { data, error } = await supabaseAdmin
        .from('products')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

    if (error) {
        console.error('Error updating product:', error);
        throw error;
    }

    return data;
}

export async function deleteProduct(id: number): Promise<boolean> {
    const { error } = await supabaseAdmin
        .from('products')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Error deleting product:', error);
        throw error;
    }

    return true;
}

// Order API Functions
export async function createOrder(order: Omit<Order, 'id' | 'created_at'>): Promise<Order | null> {
    const { data, error } = await supabaseAdmin
        .from('orders')
        .insert([{
            user_id: order.user_id || null,
            total: order.total,
            status: order.status,
            items: order.items,
            shipping_info: order.shipping_info,
            payment_method: order.payment_method
        }])
        .select()
        .single();

    if (error) {
        console.error('Error creating order:', error);
        throw error;
    }

    return data;
}

export async function getOrders(): Promise<Order[]> {
    const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching orders:', error);
        throw error;
    }

    return data || [];
}
