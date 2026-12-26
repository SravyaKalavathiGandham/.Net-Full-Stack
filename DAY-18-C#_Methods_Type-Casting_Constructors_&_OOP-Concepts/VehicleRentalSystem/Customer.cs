using System;

namespace VehicleRentalSystem
{
    public class Customer
    {
        private string _customerPin = string.Empty;

        // Auto-implemented properties
        public string CustomerName { get; set; } = string.Empty;
        public string CustomerEmail { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;
        public int Age { get; set; }
        public string City { get; set; } = string.Empty;

        // Write-Only Property (No get accessor; never displayed in console)
        public string CustomerPin
        {
            set
            {
                if (!string.IsNullOrEmpty(value) && value.Length == 4 && int.TryParse(value, out _))
                {
                    _customerPin = value;
                    Console.WriteLine("Customer PIN saved securely (hidden for privacy).");
                }
                else
                {
                    Console.WriteLine("Validation Error: Customer PIN must contain exactly 4 digits.");
                }
            }
        }

        // Method for Named Arguments demonstration
        public void RegisterCustomer(string customerName, string email, string phoneNumber, int age, string city)
        {
            this.CustomerName = customerName;
            this.CustomerEmail = email;
            this.PhoneNumber = phoneNumber;
            this.Age = age;
            this.City = city;
            Console.WriteLine($"Registered Customer: {CustomerName} | Email: {CustomerEmail} | Phone: {PhoneNumber} | Age: {Age} | City: {City}");
        }
    }
}
