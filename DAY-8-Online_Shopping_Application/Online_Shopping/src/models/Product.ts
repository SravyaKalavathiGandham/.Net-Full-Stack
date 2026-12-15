// ========================================
// PRODUCT CLASS - ENCAPSULATION
// ========================================

export class Product {

    // Private Properties
    private productId: number;
    private productName: string;
    private price: number;

    // Constructor
    constructor(productId: number, productName: string, price: number) {

        this.productId = productId;
        this.productName = productName;

        // Validate price
        if (price >= 0) {
            this.price = price;
        } else {
            throw new Error("Product price cannot be negative!");
        }

    }

    // Getter for Product ID
    getProductId(): number {
        return this.productId;
    }

    // Setter for Product ID
    setProductId(productId: number): void {
        this.productId = productId;
    }

    // Getter for Product Name
    getProductName(): string {
        return this.productName;
    }

    // Setter for Product Name
    setProductName(productName: string): void {
        this.productName = productName;
    }

    // Getter for Price
    getPrice(): number {
        return this.price;
    }

    // Setter for Price
    setPrice(price: number): void {

        if (price >= 0) {
            this.price = price;
        } else {
            throw new Error("Product price cannot be negative!");
        }

    }

    // Display Product Details
    displayProduct(): void {

        console.log("Product ID: " + this.productId);
        console.log("Product Name: " + this.productName);
        console.log("Price: Rs. " + this.price);

    }

}
