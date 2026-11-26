import { Product , OrderItem } from "./types";
import { products } from "./data";

export const fetchProductById = (id: number ): Promise<Product> =>
    new Promise((resolve, reject) => {
        setTimeout(() => {
            const product = products.find((p) => p.id === id);
            if (product) {
                resolve(product);
            } else {
                reject(new Error(`Product id ${id} not found`));
            }
        }, 1000);
    });

interface LineSuccess {
    productId: number;
    name: string;
    quantity: number;
    subtotal: number;
}
interface LineFailure {
    producId: number;
    reason: string;
}
export const processCustomerOrder = async (items: OrderItem[]) => {
    const succeeded : LineSuccess[] = [];
    const failed : LineFailure[] = [];

    for (const item of items) {
        try {
            if (item.quantity <= 0) {
                throw new Error(`Invalid quantity ${item.quantity}`);
            }
            const product = await fetchProductById(item.productId);
            if (product.stock < item.quantity) {
                throw new Error(`Insufficient stock for product ${product.name}`);
            
            }
        succeeded.push({
            productId: product.id,
            name: product.name,
            quantity: item.quantity,
            subtotal: product.price * item.quantity,
        });
    } catch (e) {
        failed.push({
            productId: item.productId,
            reason: (e as Error).message,
        });
    }
}

const total = succeeded.reduce((sum, item) => sum + item.subtotal, 0);

console.log("====== RECEIPT ======");
succeeded.forEach((item) => 
    console.log(`Ok #${item.productId} ${item.name} x ${item.quantity} = ${item.subtotal}`)
);
failed.forEach((f) => console.log(`Fail #${f.producId} ${f.reason}`));
console.log(`Total: ${total}`);
return { succeeded, failed, total };
};