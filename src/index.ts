import {products} from "./data";
import {getAvailableProducts, applyDiscountByCategory, calculateInventoryValue, summarizeInventoryByCategory} from "./inventory";
import {processCustomerOrder} from "./order";

console.log("Available Products:", getAvailableProducts(products).map((p) => p.name));

console.log("Discount 10% storage", applyDiscountByCategory(products, "Storage", 10).filter((p) => p.category === "Storage"));

const total = calculateInventoryValue(products);
const Bycate = summarizeInventoryByCategory(products);
console.log("Total:",total);
console.log("By category:",Bycate);
console.log("Sum equals total:",Object.values(Bycate).reduce((sum, value) => sum + value, 0) === total);

[-10,150].forEach((bad) => {
    try {
        applyDiscountByCategory(products, "Storage", bad);
    } catch (e) {
        console.log(`Error discount ${bad} ->`, (e as Error).message);
    }
});

const main = async () => {
    console.log('ปกติ');
    await processCustomerOrder([{productId: 1 , quantity: 2} , {productId: 4 , quantity: 1}]);
    console.log('ไม่มีสินค้า');
    await processCustomerOrder([{productId: 1 , quantity: 1}, {productId: 999 , quantity :1}]);
    console.log("เกิน stock");
    await processCustomerOrder([{productId: 7 , quantity: 100}])
    console.log("quantity ผิด");
    await processCustomerOrder([{productId: 1 , quantity: 0}, {productId: 2 , quantity: -3}]);
}
main();