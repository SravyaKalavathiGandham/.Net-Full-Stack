// ========================================
// NAMESPACE - SHOPPING UTILITIES
// ========================================

export namespace ShoppingUtils {

    // Calculate Discount Amount
    export function calculateDiscount(
        amount: number,
        discountPercentage: number
    ): number {

        if (amount < 0 || discountPercentage < 0 || discountPercentage > 100) {

            throw new Error("Invalid amount or discount percentage!");

        }

        const discount = (amount * discountPercentage) / 100;

        return Number(discount.toFixed(2));

    }

    // Calculate Final Total
    export function calculateTotal(
        price: number,
        quantity: number,
        discountPercentage: number = 0
    ): number {

        const subtotal = price * quantity;

        const discount = calculateDiscount(
            subtotal,
            discountPercentage
        );

        const total = subtotal - discount;

        return Number(total.toFixed(2));

    }

    // Generate Order ID
    let orderCounter = 0;
    export function generateOrderId(): string {
        orderCounter++;
        const orderId = "ORD-" + Date.now() + "-" + orderCounter;
        return orderId;

    }

}