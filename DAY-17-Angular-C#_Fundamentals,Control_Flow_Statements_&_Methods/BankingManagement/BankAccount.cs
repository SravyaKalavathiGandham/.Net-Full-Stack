using System;
using System.Collections.Generic;

namespace BankingManagement
{
    public class BankAccount
    {
        // ============================================================
        // 1. INSTANCE VARIABLES (Separate copy for each object)
        // ============================================================
        public long accountNumber;
        public string accountHolderName = string.Empty;
        public decimal balance;
        public string accountType = string.Empty;
        public int age;
        public char gender;
        public bool isActive;
        public int pin;
        public List<Transaction> transactions = new List<Transaction>();

        // ============================================================
        // 2. STATIC VARIABLES (Shared across all objects)
        // ============================================================
        public static string bankName = "ABC Bank";
        public static int totalAccounts = 0;
        public static int totalTransactions = 0;

        // ============================================================
        // 3. CONSTANT AND READONLY FIELDS
        // ============================================================
        public const decimal MINIMUM_BALANCE = 500m;
        public const decimal MAXIMUM_WITHDRAWAL = 25000m;
        public readonly DateTime accountCreatedDate;

        // Constructor to initialize readonly field and default state
        public BankAccount()
        {
            accountCreatedDate = DateTime.Now;
            isActive = true;
        }

        // Helper to generate unique transaction IDs
        private static string GenerateTransactionId()
        {
            return $"TXN{totalTransactions + 1:D4}";
        }

        // ============================================================
        // 4. INSTANCE METHODS
        // ============================================================

        // CreateAccount() - Reads user input with TryParse validation
        public void CreateAccount()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("        CREATE BANK ACCOUNT");
            Console.WriteLine("====================================");

            // Account Number Validation
            while (true)
            {
                Console.Write("Enter 10-digit Account Number: ");
                string? input = Console.ReadLine();
                if (long.TryParse(input, out long accNum) && ValidateAccountNumber(accNum))
                {
                    accountNumber = accNum;
                    break;
                }
                Console.WriteLine("Error: Enter a valid 10-digit numeric account number.");
            }

            // Account Holder Name
            Console.Write("Enter Account Holder Name: ");
            accountHolderName = Console.ReadLine() ?? "Unknown";

            // Age
            while (true)
            {
                Console.Write("Enter Age (18 - 100): ");
                if (int.TryParse(Console.ReadLine(), out int userAge) && userAge >= 18 && userAge <= 100)
                {
                    age = userAge;
                    break;
                }
                Console.WriteLine("Error: Please enter a valid age between 18 and 100.");
            }

            // Gender
            while (true)
            {
                Console.Write("Enter Gender (M/F/O): ");
                string? gInput = Console.ReadLine();
                if (!string.IsNullOrEmpty(gInput) && char.TryParse(gInput.ToUpper(), out char g) && (g == 'M' || g == 'F' || g == 'O'))
                {
                    gender = g;
                    break;
                }
                Console.WriteLine("Error: Enter M, F, or O.");
            }

            // Account Type using switch Statement
            Console.WriteLine("\nSelect Account Type:");
            Console.WriteLine("1. Savings Account");
            Console.WriteLine("2. Current Account");
            Console.WriteLine("3. Salary Account");
            Console.Write("Enter choice (1-3): ");
            string? typeChoice = Console.ReadLine();

            switch (typeChoice)
            {
                case "1":
                    accountType = "Savings";
                    break;
                case "2":
                    accountType = "Current";
                    break;
                case "3":
                    accountType = "Salary";
                    break;
                default:
                    Console.WriteLine("Invalid choice. Defaulting to Savings Account.");
                    accountType = "Savings";
                    break;
            }

            // Initial Deposit
            while (true)
            {
                Console.Write($"Enter Initial Deposit (Min Rs. {MINIMUM_BALANCE}): ");
                if (decimal.TryParse(Console.ReadLine(), out decimal initDeposit) && initDeposit >= MINIMUM_BALANCE)
                {
                    balance = initDeposit;
                    break;
                }
                Console.WriteLine($"Error: Initial deposit must be a valid amount >= Rs. {MINIMUM_BALANCE}.");
            }

            // Account PIN
            while (true)
            {
                Console.Write("Set a 4-digit Account PIN: ");
                if (int.TryParse(Console.ReadLine(), out int userPin) && userPin >= 1000 && userPin <= 9999)
                {
                    pin = userPin;
                    break;
                }
                Console.WriteLine("Error: PIN must be a 4-digit number.");
            }

            isActive = true;
            totalAccounts++; // Update shared static variable
            totalTransactions++;
            transactions.Add(new Transaction($"TXN{totalTransactions:D4}", "Deposit", balance, balance));

            Console.WriteLine("\nAccount Created Successfully!");
        }

        // Deposit(amount) - Uses if and if-else statements
        public void Deposit(decimal amount)
        {
            // if statement: Check whether account is active
            if (!isActive)
            {
                Console.WriteLine("Warning: Account is inactive! Deposit cannot be processed.");
                return;
            }

            // if-else statement: Check whether deposit amount is greater than zero
            if (amount > 0)
            {
                decimal previousBalance = balance; // local variable
                balance += amount;
                totalTransactions++;
                transactions.Add(new Transaction($"TXN{totalTransactions:D4}", "Deposit", amount, balance));

                Console.WriteLine("\n====================================");
                Console.WriteLine("        TRANSACTION DETAILS");
                Console.WriteLine("====================================");
                Console.WriteLine($"Transaction Type : Deposit");
                Console.WriteLine($"Deposit Amount   : Rs. {amount:N2}");
                Console.WriteLine($"Previous Balance : Rs. {previousBalance:N2}");
                Console.WriteLine($"Updated Balance  : Rs. {balance:N2}");
                Console.WriteLine("\nTransaction Completed Successfully!");
            }
            else
            {
                Console.WriteLine("Error: Deposit amount must be greater than zero.");
            }
        }

        // Withdraw(amount) - Uses nested if-else statement
        public void Withdraw(decimal amount)
        {
            if (isActive)
            {
                if (amount > 0)
                {
                    if (amount <= MAXIMUM_WITHDRAWAL)
                    {
                        if (amount <= balance)
                        {
                            if ((balance - amount) >= MINIMUM_BALANCE)
                            {
                                decimal previousBalance = balance;
                                balance -= amount;
                                totalTransactions++;
                                transactions.Add(new Transaction($"TXN{totalTransactions:D4}", "Withdrawal", amount, balance));

                                Console.WriteLine("\n====================================");
                                Console.WriteLine("        TRANSACTION DETAILS");
                                Console.WriteLine("====================================");
                                Console.WriteLine($"Transaction Type  : Withdrawal");
                                Console.WriteLine($"Withdrawal Amount : Rs. {amount:N2}");
                                Console.WriteLine($"Previous Balance  : Rs. {previousBalance:N2}");
                                Console.WriteLine($"Updated Balance   : Rs. {balance:N2}");
                                Console.WriteLine("\nTransaction Completed Successfully!");
                            }
                            else
                            {
                                Console.WriteLine($"Error: Remaining balance must be at least Rs. {MINIMUM_BALANCE}.");
                            }
                        }
                        else
                        {
                            Console.WriteLine("Error: Insufficient balance.");
                        }
                    }
                    else
                    {
                        Console.WriteLine($"Error: Amount exceeds maximum withdrawal limit of Rs. {MAXIMUM_WITHDRAWAL}.");
                    }
                }
                else
                {
                    Console.WriteLine("Error: Withdrawal amount must be greater than zero.");
                }
            }
            else
            {
                Console.WriteLine("Warning: Account is inactive! Withdrawal denied.");
            }
        }

        // CheckBalance() - Method with return value
        public decimal CheckBalance()
        {
            return balance;
        }

        // GetCustomerCategory() - Uses else-if ladder
        public string GetCustomerCategory()
        {
            if (balance >= 100000m)
                return "Platinum";
            else if (balance >= 50000m)
                return "Gold";
            else if (balance >= 10000m)
                return "Silver";
            else
                return "Regular";
        }

        // DisplayAccountDetails() - Void instance method
        public void DisplayAccountDetails()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("        BANK ACCOUNT DETAILS");
            Console.WriteLine("====================================");
            Console.WriteLine($"Bank Name      : {bankName}");
            Console.WriteLine($"Account Number : {accountNumber}");
            Console.WriteLine($"Account Holder : {accountHolderName}");
            Console.WriteLine($"Age / Gender   : {age} / {gender}");
            Console.WriteLine($"Account Type   : {accountType} Account");
            Console.WriteLine($"Balance        : Rs. {balance:N2}");
            Console.WriteLine($"Account Status : {(isActive ? "Active" : "Inactive")}");
            Console.WriteLine($"Customer Type  : {GetCustomerCategory()}");
            Console.WriteLine($"Created Date   : {accountCreatedDate:dd-MM-yyyy}");
        }

        // DisplayTransactions() - Uses foreach loop
        public void DisplayTransactions()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine($"  TRANSACTION HISTORY ({accountNumber})");
            Console.WriteLine("====================================");
            if (transactions.Count == 0)
            {
                Console.WriteLine("No transactions found.");
                return;
            }

            foreach (Transaction t in transactions)
            {
                Console.WriteLine(t.ToString());
            }
        }

        // CalculateInterest() - Uses switch expression & for loop
        public void CalculateInterest()
        {
            // switch expression to determine annual interest rate
            decimal rate = accountType switch
            {
                "Savings" => 4.0m,
                "Current" => 0.0m,
                "Salary" => 3.5m,
                _ => 0.0m
            };

            decimal annualInterest = CalculateAnnualInterest(balance, rate);

            Console.WriteLine("\n====================================");
            Console.WriteLine("      INTEREST CALCULATION");
            Console.WriteLine("====================================");
            Console.WriteLine($"Account Type   : {accountType}");
            Console.WriteLine($"Interest Rate  : {rate}%");
            Console.WriteLine($"Balance        : Rs. {balance:N2}");
            Console.WriteLine($"Annual Interest: Rs. {annualInterest:N2}");
            Console.WriteLine($"Original Balance (unchanged - Pass by Value): Rs. {balance:N2}");

            // for Loop: Projected balance for next 5 years (annual compound interest)
            Console.WriteLine("\n--- 5-Year Projected Balance (Compound Interest) ---");
            decimal projectedBalance = balance;
            for (int year = 1; year <= 5; year++)
            {
                projectedBalance += (projectedBalance * rate) / 100m;
                Console.WriteLine($"Year {year}: Rs. {projectedBalance:N2}");
            }
        }

        // TransferAmount() - Fund transfer between two BankAccount objects
        public void TransferAmount(BankAccount receiver, decimal amount)
        {
            if (receiver == null)
            {
                Console.WriteLine("Error: Receiver account does not exist.");
                return;
            }
            if (!isActive || !receiver.isActive)
            {
                Console.WriteLine("Warning: Both sender and receiver accounts must be active.");
                return;
            }
            if (accountNumber == receiver.accountNumber)
            {
                Console.WriteLine("Error: Cannot transfer to the same account.");
                return;
            }
            if (amount <= 0)
            {
                Console.WriteLine("Error: Transfer amount must be greater than zero.");
                return;
            }
            if ((balance - amount) < MINIMUM_BALANCE)
            {
                Console.WriteLine($"Error: Insufficient balance. Minimum balance of Rs. {MINIMUM_BALANCE} must be maintained.");
                return;
            }

            balance -= amount;
            receiver.balance += amount;
            totalTransactions++;
            transactions.Add(new Transaction($"TXN{totalTransactions:D4}", "Transfer Out", amount, balance));
            receiver.transactions.Add(new Transaction($"TXN{totalTransactions:D4}", "Transfer In", amount, receiver.balance));

            Console.WriteLine("\nTransfer Completed Successfully!");
            Console.WriteLine($"Rs. {amount:N2} transferred from {accountNumber} to {receiver.accountNumber}.");
            Console.WriteLine($"Sender Remaining Balance: Rs. {balance:N2}");
        }

        // ============================================================
        // 5. PARAMETER DEMONSTRATIONS (Pass by Value, ref, out)
        // ============================================================

        // Pass by Value
        public static decimal CalculateAnnualInterest(decimal currentBalance, decimal interestRate)
        {
            return (currentBalance * interestRate) / 100m;
        }

        // ref Parameter
        public static void UpdateBalance(ref decimal balanceRef, decimal transactionAmount)
        {
            balanceRef += transactionAmount;
        }

        // out Parameter
        public static void CalculateLoanDetails(
            decimal loanAmount,
            decimal annualInterestRate,
            int years,
            out decimal totalInterest,
            out decimal totalRepayment,
            out decimal monthlyInstallment)
        {
            totalInterest = (loanAmount * annualInterestRate * years) / 100m;
            totalRepayment = loanAmount + totalInterest;
            monthlyInstallment = totalRepayment / (years * 12);
        }

        // ============================================================
        // 6. STATIC METHODS (Called using class name)
        // ============================================================
        public static void DisplayBankName()
        {
            Console.WriteLine($"Welcome to {bankName}!");
        }

        public static void DisplayBankStatistics()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("          BANK STATISTICS");
            Console.WriteLine("====================================");
            Console.WriteLine($"Bank Name          : {bankName}");
            Console.WriteLine($"Total Accounts     : {totalAccounts}");
            Console.WriteLine($"Total Transactions : {totalTransactions}");
        }

        public static bool ValidateAccountNumber(long number)
        {
            return number >= 1000000000L && number <= 9999999999L;
        }

        public static void DisplayMenu()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("     BANKING MANAGEMENT SYSTEM");
            Console.WriteLine("====================================");
            Console.WriteLine("1.  Create Bank Account");
            Console.WriteLine("2.  Deposit Amount");
            Console.WriteLine("3.  Withdraw Amount");
            Console.WriteLine("4.  Check Balance");
            Console.WriteLine("5.  Display Account Details");
            Console.WriteLine("6.  Display Transaction History");
            Console.WriteLine("7.  Calculate Interest");
            Console.WriteLine("8.  Transfer Amount");
            Console.WriteLine("9.  Display Bank Statistics");
            Console.WriteLine("10. Batch Deposit (Demonstrates 'continue')");
            Console.WriteLine("11. Ref & Out Parameter Demos (Loan & Update)");
            Console.WriteLine("12. Exit");
            Console.Write("Enter your choice: ");
        }
    }
}
