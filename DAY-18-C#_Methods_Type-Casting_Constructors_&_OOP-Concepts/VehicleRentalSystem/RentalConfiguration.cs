using System;

namespace VehicleRentalSystem
{
    public class RentalConfiguration
    {
        public string CurrencySymbol { get; private set; }
        public string SupportEmail { get; private set; }
        public int MaxBookingsPerCustomer { get; private set; }

        // Private Constructor - prevents direct instantiation
        private RentalConfiguration()
        {
            CurrencySymbol = "Rs.";
            SupportEmail = "support@aprentals.com";
            MaxBookingsPerCustomer = 5;
        }

        // Static method to create and return an object
        public static RentalConfiguration CreateConfiguration()
        {
            Console.WriteLine("[RentalConfiguration] Created via static factory method (private constructor).");
            return new RentalConfiguration();
        }

        public void DisplayConfig()
        {
            Console.WriteLine($"Currency: {CurrencySymbol} | Support: {SupportEmail} | Max Bookings/Customer: {MaxBookingsPerCustomer}");
        }
    }
}
