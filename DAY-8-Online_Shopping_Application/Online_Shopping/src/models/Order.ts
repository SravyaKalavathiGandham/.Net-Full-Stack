// ========================================
// ORDER MODEL
// ========================================

export class Order {

    constructor(
        public orderId: string,
        public customerName: string,
        public productName: string,
        public quantity: number,
        public totalAmount: number,
        public couponCode?: string
    ) {}

    // Display Order Details
    displayOrder(): void {

        console.log("\n========== ORDER INFORMATION ==========");

        console.log("Order ID: " + this.orderId);

        console.log("Customer Name: " + this.customerName);

        console.log("Product Name: " + this.productName);

        console.log("Quantity: " + this.quantity);

        console.log("Total Amount: Rs. " + this.totalAmount);

        console.log("Coupon Code: " + (this.couponCode ?? "Not Applied"));

        console.log("========================================");

    }

}