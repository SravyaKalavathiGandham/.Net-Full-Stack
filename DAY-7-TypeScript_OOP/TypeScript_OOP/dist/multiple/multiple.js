"use strict";
// ========================================
// MULTIPLE INHERITANCE - EXAMPLE 1
// Camera + MusicPlayer -> SmartPhone
// ========================================
// Class implementing both interfaces
class SmartPhone {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    takePhoto() {
        console.log("Taking a photo...");
    }
    recordVideo() {
        console.log("Recording a video...");
    }
    playMusic() {
        console.log("Playing music...");
    }
    stopMusic() {
        console.log("Music stopped.");
    }
    makeCall() {
        console.log("Making a call...");
    }
}
// Object Creation
console.log("===== SMARTPHONE DETAILS =====");
const phone = new SmartPhone("Samsung", "Galaxy S25");
console.log("Brand: " + phone.brand);
console.log("Model: " + phone.model);
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();
phone.makeCall();
// Class implementing both interfaces
class Payment {
    constructor(amount, paymentId) {
        this.amount = amount;
        this.paymentId = paymentId;
    }
    processPayment() {
        console.log("Payment Processed Successfully.");
        console.log("Payment Amount: " + this.amount);
    }
    printReceipt() {
        console.log("Printing Payment Receipt...");
        console.log("Payment ID: " + this.paymentId);
        console.log("Amount: " + this.amount);
    }
    processRefund() {
        console.log("Refund Processed Successfully.");
        console.log("Refund Amount: " + this.amount);
    }
}
// Object Creation
console.log("\n===== PAYMENT DETAILS =====");
const payment = new Payment(5000, "PAY101");
payment.processPayment();
payment.printReceipt();
payment.processRefund();
