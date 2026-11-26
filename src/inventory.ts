import { Product , Category } from "./types";

export const getAvailableProducts = (products: Product[]): Product[] =>
    products.filter((p) => p.isActive === true  && p.stock > 0);

export const applyDiscountByCategory = (
    products: Product[], 
    category : Category, 
    discountPercent : number
): Product[] => {
    if (discountPercent < 0 || discountPercent > 100) {
        throw new Error("Discount percent must be between 0 and 100");
    }
    return products.map((p) => {
        if (p.category === category) {
            return { ...p, price: p.price - (p.price * discountPercent / 100) };
        }
        return p;
    });
}

export const calculateInventoryValue = (products: Product[]): number => 
    products.reduce((sum, p) => sum + (p.price * p.stock), 0);

export const summarizeInventoryByCategory = (products: Product[]
): Record<string,number> =>
    products.reduce<Record<string, number>>((acc, p) => {
        acc[p.category] = (acc[p.category] ?? 0) + p.price * p.stock;
        return acc;
    }, {});