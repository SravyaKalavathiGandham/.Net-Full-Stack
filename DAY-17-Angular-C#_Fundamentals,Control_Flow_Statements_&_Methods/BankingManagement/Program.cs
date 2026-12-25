using System;
using System.Collections.Generic;

namespace BankingManagement
{
    internal class Program
    {
        static List<BankAccount> accounts = new List<BankAccount>();

        static void Main(string[] args)
        {
            BankAccount.DisplayBankName();

            // Demonstrate Console.Read() reading a character and displaying its ASCII/integer value
            Console.Write("\nPress any key + Enter to start (Console.Read demo): ");
            int charValue = Console.Read();
            Console.ReadLine(); // Clear remaining input buffer
            Console.WriteLine($"Character entered: '{(char)charValue}' | Integer (ASCII) value: {charValue}");
            Console.WriteLine("Press any key to open the main menu...");
            Console.ReadKey();

            int choice = 0;

            // do-while loop: display menu at least once until Exit (12)
            do
            {
                Console.Clear();
                BankAccount.DisplayMenu();

                if (!int.TryParse(Console.ReadLine(), out choice))
                {
                    Console.WriteLine("Invalid input! Please enter a numeric menu option.");
                    Pause();
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        BankAccount newAcc = new BankAccount();
                        newAcc.CreateAccount();
                        accounts.Add(newAcc);
                        break;

                    case 2:
                        BankAccount? depAcc = SelectAccountWithPin();
                        if (depAcc != null)
                        {
                            Console.Write("Enter deposit amount: Rs. ");
                            if (decimal.TryParse(Console.ReadLine(), out decimal depAmt))
                                depAcc.Deposit(depAmt);
                            else
                                Console.WriteLine("Error: Invalid numeric amount.");
                        }
                        break;

                    case 3:
                        BankAccount? wdAcc = SelectAccountWithPin();
                        if (wdAcc != null)
                        {
                            Console.Write("Enter withdrawal amount: Rs. ");
                            if (decimal.TryParse(Console.ReadLine(), out decimal wdAmt))
                                wdAcc.Withdraw(wdAmt);
                            else
                                Console.WriteLine("Error: Invalid numeric amount.");
                        }
                        break;

                    case 4:
                        BankAccount? balAcc = SelectAccountWithPin();
                        if (balAcc != null)
                        {
                            Console.WriteLine($"\nCurrent Balance for {balAcc.accountHolderName}: Rs. {balAcc.CheckBalance():N2}");
                        }
                        break;

                    case 5:
                        BankAccount? detAcc = SelectAccount();
                        if (detAcc != null)
                        {
                            detAcc.DisplayAccountDetails();
                        }
                        break;

                    case 6:
                        BankAccount? txnAcc = SelectAccountWithPin();
                        if (txnAcc != null)
                        {
                            txnAcc.DisplayTransactions();
                        }
                        break;

                    case 7:
                        BankAccount? intAcc = SelectAccount();
                        if (intAcc != null)
                        {
                            intAcc.CalculateInterest();
                        }
                        break;

                    case 8:
                        Console.WriteLine("\n--- Sender Account ---");
                        BankAccount? sender = SelectAccountWithPin();
                        if (sender != null)
                        {
                            Console.WriteLine("\n--- Receiver Account ---");
                            BankAccount? receiver = SelectAccount();
                            if (receiver != null)
                            {
                                Console.Write("Enter transfer amount: Rs. ");
                                if (decimal.TryParse(Console.ReadLine(), out decimal transAmt))
                                    sender.TransferAmount(receiver, transAmt);
                                else
                                    Console.WriteLine("Error: Invalid numeric amount.");
                            }
                        }
                        break;

                    case 9:
                        BankAccount.DisplayBankStatistics();
                        break;

                    case 10:
                        // Demonstrates 'continue' jumping statement
                        BankAccount? batchAcc = SelectAccountWithPin();
                        if (batchAcc != null)
                        {
                            Console.Write("Enter multiple deposit amounts separated by commas (e.g., 1000, -50, 2000): ");
                            string? line = Console.ReadLine();
                            if (!string.IsNullOrEmpty(line))
                            {
                                string[] parts = line.Split(',');
                                foreach (string p in parts)
                                {
                                    if (!decimal.TryParse(p.Trim(), out decimal amt) || amt <= 0)
                                    {
                                        Console.WriteLine($"Skipping invalid amount: '{p.Trim()}'");
                                        continue; // Skip invalid amount and continue with remaining
                                    }
                                    batchAcc.Deposit(amt);
                                }
                            }
                        }
                        break;

                    case 11:
                        RunParameterDemos();
                        break;

                    case 12:
                        Console.WriteLine("\nThank you for using ABC Bank. Exiting...");
                        break;

                    default:
                        Console.WriteLine("Error: Invalid menu option. Please choose between 1 and 12.");
                        break;
                }

                if (choice != 12)
                {
                    Pause();
                }

            } while (choice != 12);
        }

        // Helper: Select account without PIN
        static BankAccount? SelectAccount()
        {
            if (accounts.Count == 0)
            {
                Console.WriteLine("No accounts exist yet. Please create an account first.");
                return null;
            }

            Console.Write("Enter Account Number: ");
            if (long.TryParse(Console.ReadLine(), out long accNum))
            {
                foreach (BankAccount acc in accounts)
                {
                    if (acc.accountNumber == accNum)
                        return acc;
                }
            }

            Console.WriteLine("Error: Account not found.");
            return null;
        }

        // Helper: while loop with max 3 attempts and break on success
        static BankAccount? SelectAccountWithPin()
        {
            BankAccount? acc = SelectAccount();
            if (acc == null) return null;

            int attempts = 0;
            const int maxAttempts = 3;
            bool authenticated = false;

            while (attempts < maxAttempts)
            {
                Console.Write($"Enter 4-digit PIN (Attempt {attempts + 1}/{maxAttempts}): ");
                if (int.TryParse(Console.ReadLine(), out int enteredPin) && enteredPin == acc.pin)
                {
                    authenticated = true;
                    break; // Stop PIN verification immediately after success
                }
                attempts++;
                Console.WriteLine("Incorrect PIN.");
            }

            if (!authenticated)
            {
                acc.isActive = false;
                Console.WriteLine("Account Temporarily Locked");
                return null;
            }

            return acc;
        }

        // Helper: Demonstrates ref and out parameters
        static void RunParameterDemos()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("    REF & OUT PARAMETER DEMOS");
            Console.WriteLine("====================================");

            // 1. ref Parameter Demo
            decimal sampleBalance = 5000m;
            decimal depositAmt = 2000m;
            Console.WriteLine($"[ref Demo] Original Balance: Rs. {sampleBalance:N2}");
            Console.WriteLine($"[ref Demo] Deposit Amount  : Rs. {depositAmt:N2}");
            BankAccount.UpdateBalance(ref sampleBalance, depositAmt);
            Console.WriteLine($"[ref Demo] Updated Balance : Rs. {sampleBalance:N2}");

            // 2. out Parameter Demo
            Console.WriteLine("\n[out Demo] Loan Calculation");
            Console.Write("Enter Loan Amount: Rs. ");
            decimal loanAmt = decimal.TryParse(Console.ReadLine(), out decimal l) ? l : 100000m;
            Console.Write("Enter Annual Interest Rate (%): ");
            decimal rate = decimal.TryParse(Console.ReadLine(), out decimal r) ? r : 10m;
            Console.Write("Enter Loan Duration (Years): ");
            int years = int.TryParse(Console.ReadLine(), out int y) ? y : 2;

            BankAccount.CalculateLoanDetails(
                loanAmt, rate, years,
                out decimal totalInterest,
                out decimal totalRepayment,
                out decimal monthlyInstallment);

            Console.WriteLine($"Total Interest     : Rs. {totalInterest:N2}");
            Console.WriteLine($"Total Repayment    : Rs. {totalRepayment:N2}");
            Console.WriteLine($"Monthly Installment: Rs. {monthlyInstallment:N2}");
        }

        static void Pause()
        {
            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
        }
    }
}
