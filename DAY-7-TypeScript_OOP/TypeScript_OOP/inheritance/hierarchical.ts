// ========================================
// HIERARCHICAL INHERITANCE
// BankAccount -> SavingsAccount, CurrentAccount
// ========================================

// Parent Class
class BankAccount {

    accountNumber: number;
    balance: number;

    // Constructor
    constructor(accountNumber: number, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    // Deposit Method
    deposit(amount: number): void {
        this.balance += amount;
        console.log("Deposited Amount: " + amount);
        console.log("Updated Balance: " + this.balance);
    }

    // Withdraw Method
    withdraw(amount: number): void {

        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn Amount: " + amount);
            console.log("Remaining Balance: " + this.balance);
        } else {
            console.log("Insufficient Balance!");
        }
    }
}

// Child Class 1
class SavingsAccount extends BankAccount {

    interestRate: number;

    constructor(accountNumber: number, balance: number, interestRate: number) {

        super(accountNumber, balance);

        this.interestRate = interestRate;
    }

    // Calculate Interest Method
    calculateInterest(): void {

        const interest = (this.balance * this.interestRate) / 100;

        console.log("Interest Rate: " + this.interestRate + "%");
        console.log("Calculated Interest: " + interest);
    }
}

// Child Class 2
class CurrentAccount extends BankAccount {

    overdraftLimit: number;

    constructor(accountNumber: number, balance: number, overdraftLimit: number) {

        super(accountNumber, balance);

        this.overdraftLimit = overdraftLimit;
    }

    // Check Overdraft Method
    checkOverdraft(amount: number): void {

        const requiredAmount = amount - this.balance;

        if (requiredAmount > 0 && requiredAmount <= this.overdraftLimit) {

            console.log("Overdraft Available: Yes");
            console.log("Overdraft Amount Required: " + requiredAmount);

        } else if (requiredAmount <= 0) {

            console.log("Sufficient Balance Available.");

        } else {

            console.log("Overdraft Limit Exceeded!");
        }
    }
}

// ========================================
// OBJECT CREATION
// ========================================

console.log("===== SAVINGS ACCOUNT =====");

const savings = new SavingsAccount(1001, 50000, 5);

console.log("Account Number: " + savings.accountNumber);
console.log("Balance: " + savings.balance);

savings.deposit(10000);
savings.withdraw(5000);
savings.calculateInterest();


console.log("\n===== CURRENT ACCOUNT =====");

const current = new CurrentAccount(2001, 30000, 10000);

console.log("Account Number: " + current.accountNumber);
console.log("Balance: " + current.balance);

current.deposit(5000);
current.withdraw(10000);
current.checkOverdraft(40000);