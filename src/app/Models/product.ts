export interface Product {
    product_id: string;
    product_name: string;
    description?: string;
    price: number;
    image?: string | null;
    category?: string; // Use 'string' for names (e.g., "Electronics") or 'number' for IDs
}

export type CreateProductDto = Omit<Product, 'product_id'>;
