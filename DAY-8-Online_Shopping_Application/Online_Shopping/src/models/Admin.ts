// ========================================
// ADMIN CLASS - INHERITANCE + INTERFACE
// ========================================

import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

// Admin extends User and implements ProductOperations
export class Admin extends User implements ProductOperations {

    // Product storage
    private products: Product[] = [];

    // Constructor
    constructor(userId: number, name: string, email: string) {

        super(userId, name, email);

    }

    // Implementing Abstract Method
    displayRole(): void {

        console.log("Role: Admin");

        console.log("Admin Name: " + this.name);

        console.log("Email: " + this.getEmail());

    }

    // Add Product
    addProduct(product: Product): void {

        this.products.push(product);

        console.log(
            product.getProductName() + " added successfully!"
        );

    }

    // Update Product
    updateProduct(
        productId: number,
        newName: string,
        newPrice: number
    ): void {

        const product = this.products.find(
            (p) => p.getProductId() === productId
        );

        if (product) {

            product.setProductName(newName);

            product.setPrice(newPrice);

            console.log("Product updated successfully!");

        } else {

            console.log("Product not found!");

        }

    }

    // Delete Product
    deleteProduct(productId: number): void {

        const index = this.products.findIndex(
            (p) => p.getProductId() === productId
        );

        if (index !== -1) {

            const deletedProduct = this.products.splice(index, 1);

            console.log(
                deletedProduct[0].getProductName() +
                " deleted successfully!"
            );

        } else {

            console.log("Product not found!");

        }

    }

    // Get All Products
    getProducts(): Product[] {

        return this.products;

    }

}
