// ========================================
// MULTIPLE INHERITANCE - EXAMPLE 1
// Camera + MusicPlayer -> SmartPhone
// ========================================

// Interface 1
interface Camera {

    takePhoto(): void;
    recordVideo(): void;
}

// Interface 2
interface MusicPlayer {

    playMusic(): void;
    stopMusic(): void;
}

// Class implementing both interfaces
class SmartPhone implements Camera, MusicPlayer {

    brand: string;
    model: string;

    constructor(brand: string, model: string) {

        this.brand = brand;
        this.model = model;
    }

    takePhoto(): void {
        console.log("Taking a photo...");
    }

    recordVideo(): void {
        console.log("Recording a video...");
    }

    playMusic(): void {
        console.log("Playing music...");
    }

    stopMusic(): void {
        console.log("Music stopped.");
    }

    makeCall(): void {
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


// ========================================
// MULTIPLE INHERITANCE - EXAMPLE 2
// Printable + Refundable -> Payment
// ========================================

// Interface 1
interface Printable {

    printReceipt(): void;
}

// Interface 2
interface Refundable {

    processRefund(): void;
}

// Class implementing both interfaces
class Payment implements Printable, Refundable {

    amount: number;
    paymentId: string;

    constructor(amount: number, paymentId: string) {

        this.amount = amount;
        this.paymentId = paymentId;
    }

    processPayment(): void {
        console.log("Payment Processed Successfully.");
        console.log("Payment Amount: " + this.amount);
    }

    printReceipt(): void {
        console.log("Printing Payment Receipt...");
        console.log("Payment ID: " + this.paymentId);
        console.log("Amount: " + this.amount);
    }

    processRefund(): void {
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