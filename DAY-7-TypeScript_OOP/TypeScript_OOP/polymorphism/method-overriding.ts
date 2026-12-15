// ========================================
// RUNTIME POLYMORPHISM - EXAMPLE 1
// ONLINE PAYMENT APPLICATION
// ========================================

// Parent Class
class Payment {

    amount: number;

    constructor(amount: number) {
        this.amount = amount;
    }

    pay(): void {
        console.log("Processing payment...");
    }
}

// Child Class 1
class UPI extends Payment {

    upiId: string;

    constructor(amount: number, upiId: string) {
        super(amount);
        this.upiId = upiId;
    }

    // Method Overriding
    override pay(): void {
        console.log("Payment through UPI");
        console.log("UPI ID: " + this.upiId);
        console.log("Amount Paid: " + this.amount);
    }
}

// Child Class 2
class CreditCard extends Payment {

    cardNumber: number;

    constructor(amount: number, cardNumber: number) {
        super(amount);
        this.cardNumber = cardNumber;
    }

    // Method Overriding
    override pay(): void {
        console.log("Payment through Credit Card");
        console.log("Card Number: " + this.cardNumber);
        console.log("Amount Paid: " + this.amount);
    }
}

// Child Class 3
class NetBanking extends Payment {

    bankName: string;

    constructor(amount: number, bankName: string) {
        super(amount);
        this.bankName = bankName;
    }

    // Method Overriding
    override pay(): void {
        console.log("Payment through Net Banking");
        console.log("Bank Name: " + this.bankName);
        console.log("Amount Paid: " + this.amount);
    }
}

// Customer Class
class Customer {

    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    makePayment(payment: Payment): void {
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

    restaurantName: string;

    constructor(restaurantName: string) {
        this.restaurantName = restaurantName;
    }

    prepareFood(): void {
        console.log("Preparing food...");
    }
}

// Child Class 1
class PizzaRestaurant extends Restaurant {

    pizzaType: string;

    constructor(restaurantName: string, pizzaType: string) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }

    // Method Overriding
    override prepareFood(): void {
        console.log("Restaurant: " + this.restaurantName);
        console.log("Preparing " + this.pizzaType + " Pizza.");
    }
}

// Child Class 2
class BiryaniRestaurant extends Restaurant {

    biryaniType: string;

    constructor(restaurantName: string, biryaniType: string) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }

    // Method Overriding
    override prepareFood(): void {
        console.log("Restaurant: " + this.restaurantName);
        console.log("Preparing " + this.biryaniType + " Biryani.");
    }
}

// Child Class 3
class BurgerRestaurant extends Restaurant {

    burgerType: string;

    constructor(restaurantName: string, burgerType: string) {
        super(restaurantName);
        this.burgerType = burgerType;
    }

    // Method Overriding
    override prepareFood(): void {
        console.log("Restaurant: " + this.restaurantName);
        console.log("Preparing " + this.burgerType + " Burger.");
    }
}

// Customer Class
class CustomerFood {

    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    placeOrder(restaurant: Restaurant): void {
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
