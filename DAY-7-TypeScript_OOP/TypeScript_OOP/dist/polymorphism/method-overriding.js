"use strict";
// ========================================
// RUNTIME POLYMORPHISM - EXAMPLE 1
// ONLINE PAYMENT APPLICATION
// ========================================
// Parent Class
class Payment {
    constructor(amount) {
        this.amount = amount;
    }
    pay() {
        console.log("Processing payment...");
    }
}
// Child Class 1
class UPI extends Payment {
    constructor(amount, upiId) {
        super(amount);
        this.upiId = upiId;
    }
    // Method Overriding
    pay() {
        console.log("Payment through UPI");
        console.log("UPI ID: " + this.upiId);
        console.log("Amount Paid: " + this.amount);
    }
}
// Child Class 2
class CreditCard extends Payment {
    constructor(amount, cardNumber) {
        super(amount);
        this.cardNumber = cardNumber;
    }
    // Method Overriding
    pay() {
        console.log("Payment through Credit Card");
        console.log("Card Number: " + this.cardNumber);
        console.log("Amount Paid: " + this.amount);
    }
}
// Child Class 3
class NetBanking extends Payment {
    constructor(amount, bankName) {
        super(amount);
        this.bankName = bankName;
    }
    // Method Overriding
    pay() {
        console.log("Payment through Net Banking");
        console.log("Bank Name: " + this.bankName);
        console.log("Amount Paid: " + this.amount);
    }
}
// Customer Class
class Customer {
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    makePayment(payment) {
        console.log("\nCustomer: " + this.name);
        console.log("Customer ID: " + this.customerId);
        // Runtime Polymorphism
        payment.pay();
    }
}
// ========================================
// OBJECT CREATION
// ========================================
console.log("===== ONLINE PAYMENT APPLICATION =====");
const customer = new Customer(101, "Kalavathi");
const upiPayment = new UPI(1500, "kalavathi@upi");
const cardPayment = new CreditCard(2500, 123456789012);
const bankPayment = new NetBanking(3500, "SBI");
customer.makePayment(upiPayment);
customer.makePayment(cardPayment);
customer.makePayment(bankPayment);
// ========================================
// RUNTIME POLYMORPHISM - EXAMPLE 2
// FOOD DELIVERY APPLICATION
// ========================================
// Parent Class
class Restaurant {
    constructor(restaurantName) {
        this.restaurantName = restaurantName;
    }
    prepareFood() {
        console.log("Preparing food...");
    }
}
// Child Class 1
class PizzaRestaurant extends Restaurant {
    constructor(restaurantName, pizzaType) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }
    // Method Overriding
    prepareFood() {
        console.log("Restaurant: " + this.restaurantName);
        console.log("Preparing " + this.pizzaType + " Pizza.");
    }
}
// Child Class 2
class BiryaniRestaurant extends Restaurant {
    constructor(restaurantName, biryaniType) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }
    // Method Overriding
    prepareFood() {
        console.log("Restaurant: " + this.restaurantName);
        console.log("Preparing " + this.biryaniType + " Biryani.");
    }
}
// Child Class 3
class BurgerRestaurant extends Restaurant {
    constructor(restaurantName, burgerType) {
        super(restaurantName);
        this.burgerType = burgerType;
    }
    // Method Overriding
    prepareFood() {
        console.log("Restaurant: " + this.restaurantName);
        console.log("Preparing " + this.burgerType + " Burger.");
    }
}
// Customer Class
class CustomerFood {
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    placeOrder(restaurant) {
        console.log("\nCustomer: " + this.name);
        console.log("Customer ID: " + this.customerId);
        // Runtime Polymorphism
        restaurant.prepareFood();
    }
}
// ========================================
// OBJECT CREATION
// ========================================
console.log("\n===== FOOD DELIVERY APPLICATION =====");
const foodCustomer = new CustomerFood(201, "Kalavathi");
const pizza = new PizzaRestaurant("Dominos", "Margherita");
const biryani = new BiryaniRestaurant("Paradise", "Chicken");
const burger = new BurgerRestaurant("Burger King", "Veg");
foodCustomer.placeOrder(pizza);
foodCustomer.placeOrder(biryani);
foodCustomer.placeOrder(burger);
