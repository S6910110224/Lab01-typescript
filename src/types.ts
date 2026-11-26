export type Category = "Peripheral" | "Component" | "Storage"

export interface Product {
    id: number;
    name: string;
    category: Category;
    price: number;
    stock: number;
    isActive: boolean;
}

export interface OrderItem {
    productId: number;
    quantity: number;
}