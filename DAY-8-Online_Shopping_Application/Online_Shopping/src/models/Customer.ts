// ========================================
// CUSTOMER CLASS - INHERITANCE
// ========================================

import { User } from "./User";
import { Product } from "./Product";

// Customer extends User
export class Customer extends User {

    // Constructor
    constructor(userId: number, name: string, email: string) {

        super(userId, name, email);

    }

    // Implementing Abstract Method
    displayRole(): void {

        console.log("Role: Customer");

        console.log("Customer Name: " + this.name);

        console.log("Email: " + this.getEmail());

    }

    // View Available Products
    viewProducts(products: Product[]): void {

        console.log("\nAvailable Products:");

        products.forEach((product) => {

            product.displayProduct();

            console.log("-------------------");

        });

    }


// ========================================
// METHOD OVERLOADING - PLACE ORDER
// ========================================

// Method 1: Order with product name
placeOrder(productName: string): void;

// Method 2: Order with product name and quantity
placeOrder(productName: string, quantity: number): void;

// Method 3: Order with product name, quantity and coupon
placeOrder(
    productName: string,
    quantity: number,
    couponCode: string
): void;

// Actual Implementation
placeOrder(
    productName: string,
    quantity?: number,
    couponCode?: string
): void {

    // Default quantity is 1
    const orderQuantity = quantity ?? 1;

    console.log("\n========== ORDER DETAILS ==========");

    console.log("Product Name: " + productName);

    console.log("Quantity: " + orderQuantity);

    if (couponCode) {

        console.log("Coupon Code: " + couponCode);

    } else {

        console.log("Coupon Code: Not Applied");

    }

    console.log("Order placed successfully!");

    console.log("===================================");

}

}