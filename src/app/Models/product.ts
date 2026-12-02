export interface Product {
    product_id: string;
    product_name: string;
    description: string;
    price: number;
}

export type CreateProductDto = Omit<Product, 'product_id'>;
