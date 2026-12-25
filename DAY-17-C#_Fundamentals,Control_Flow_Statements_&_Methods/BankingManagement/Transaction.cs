using System;

namespace BankingManagement
{
    public class Transaction
    {
        public string TransactionId { get; set; }
        public string TransactionType { get; set; }
        public decimal Amount { get; set; }
        public DateTime Date { get; set; }
        public decimal RemainingBalance { get; set; }

        public Transaction(string id, string type, decimal amount, decimal remainingBalance)
        {
            TransactionId = id;
            TransactionType = type;
            Amount = amount;
            Date = DateTime.Now;
            RemainingBalance = remainingBalance;
        }

        public override string ToString()
        {
            return $"[{TransactionId}] {Date:dd-MM-yyyy HH:mm:ss} | {TransactionType,-12} | Amount: Rs. {Amount,10:N2} | Balance: Rs. {RemainingBalance,10:N2}";
        }
    }
}
