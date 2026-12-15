// ========================================
// ONLINE SHOPPING MANAGEMENT SYSTEM
// MAIN APPLICATION
// ========================================


// ========================================
// STEP 1: IMPORT REQUIRED MODULES
// ========================================

import { Admin } from "./models/Admin";

import { Customer } from "./models/Customer";

import { Product } from "./models/Product";

import { Order } from "./models/Order";

import { Storage } from "./generics/Storage";

import { ShoppingUtils } from "./utils/ShoppingUtils";


// ========================================
// STEP 2: CREATE ADMIN OBJECT
// ========================================

console.log("\n========== ADMIN DETAILS ==========");

const admin = new Admin(
    1,
    "Kala",
    "admin@gmail.com"
);

// Admin Login
admin.login();

// Display Admin Role
admin.displayRole();


// ========================================
// STEP 3: CREATE CUSTOMER OBJECT
// ========================================

console.log("\n========== CUSTOMER DETAILS ==========");

const customer = new Customer(
    101,
    "Sravya",
    "customer@gmail.com"
);

// Customer Login
customer.login();

// Display Customer Role
customer.displayRole();


// ========================================
// STEP 4: ADMIN ADDS PRODUCTS
// ========================================

console.log("\n========== ADD PRODUCTS ==========");

const product1 = new Product(101, "Laptop", 50000);

const product2 = new Product(102, "Mouse", 1000);

const product3 = new Product(103, "Keyboard", 2000);

// Admin adds products

admin.addProduct(product1);

admin.addProduct(product2);

admin.addProduct(product3);


// ========================================
// STEP 5: ADMIN UPDATES PRODUCT
// ========================================

console.log("\n========== UPDATE PRODUCT ==========");

admin.updateProduct(
    103,
    "Mechanical Keyboard",
    3000
);


// ========================================
// STEP 6: ADMIN DELETES PRODUCT
// ========================================

console.log("\n========== DELETE PRODUCT ==========");

admin.deleteProduct(102);


// ========================================
// STEP 7: CUSTOMER VIEWS PRODUCTS
// ========================================

console.log("\n========== AVAILABLE PRODUCTS ==========");

const availableProducts = admin.getProducts();

customer.viewProducts(availableProducts);


// ========================================
// STEP 8: METHOD OVERLOADING
// ========================================

console.log("\n========== PLACE ORDERS ==========");

// Order 1: Product Name Only

customer.placeOrder("Laptop");

// Order 2: Product Name and Quantity

customer.placeOrder("Mechanical Keyboard", 2);

// Order 3: Product Name, Quantity and Coupon

customer.placeOrder("Laptop", 1, "SAVE10");


// ========================================
// STEP 9: GENERIC STORAGE - PRODUCTS
// ========================================

console.log("\n========== PRODUCT STORAGE ==========");

const productStorage = new Storage<Product>();

availableProducts.forEach((product) => {

    productStorage.addItem(product);

});

console.log("All Stored Products:");

productStorage.getAllItems().forEach((product) => {

    product.displayProduct();

});


// Retrieve Individual Product

console.log("\nFirst Product from Storage:");

productStorage.getItem(0).displayProduct();


// ========================================
// STEP 10: GENERIC STORAGE - CUSTOMERS
// ========================================

console.log("\n========== CUSTOMER STORAGE ==========");

const customerStorage = new Storage<Customer>();

customerStorage.addItem(customer);

console.log("All Stored Customers:");

customerStorage.getAllItems().forEach((customer) => {

    customer.displayRole();

});


// ========================================
// STEP 11: NAMESPACE - DISCOUNT AND TOTAL
// ========================================

console.log("\n========== SHOPPING CALCULATIONS ==========");


// Calculate Discount

const discount = ShoppingUtils.calculateDiscount(
    50000,
    10
);

console.log("Discount Amount: Rs. " + discount);


// Calculate Final Total

const total = ShoppingUtils.calculateTotal(
    50000,
    2,
    10
);

console.log("Final Total: Rs. " + total);


// Generate Order ID

const generatedOrderId = ShoppingUtils.generateOrderId();

console.log("Generated Order ID: " + generatedOrderId);


// ========================================
// STEP 12: GENERIC STORAGE - ORDERS
// ========================================

console.log("\n========== ORDER STORAGE ==========");

const orderStorage = new Storage<Order>();

// Create Order Objects

const order1 = new Order(
    ShoppingUtils.generateOrderId(),
    "Sravya",
    "Laptop",
    1,
    ShoppingUtils.calculateTotal(50000, 1)
);

const order2 = new Order(
    ShoppingUtils.generateOrderId(),
    "Sravya",
    "Mechanical Keyboard",
    2,
    ShoppingUtils.calculateTotal(3000, 2)
);

const order3 = new Order(
    ShoppingUtils.generateOrderId(),
    "Sravya",
    "Laptop",
    1,
    ShoppingUtils.calculateTotal(50000, 1, 10),
    "SAVE10"
);


// Add Orders to Generic Storage

orderStorage.addItem(order1);

orderStorage.addItem(order2);

orderStorage.addItem(order3);


// Display All Orders

console.log("\nAll Customer Orders:");

orderStorage.getAllItems().forEach((order) => {

    order.displayOrder();

});


// Retrieve Individual Order

console.log("\nFirst Order from Storage:");

orderStorage.getItem(0).displayOrder();


// ========================================
// APPLICATION COMPLETED
// ========================================

console.log("\n========================================");

console.log("ONLINE SHOPPING MANAGEMENT SYSTEM");

console.log("APPLICATION EXECUTED SUCCESSFULLY!");

console.log("========================================");