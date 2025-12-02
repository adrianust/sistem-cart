export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface CartState {
    items: CartItem[];
    total: number;
}