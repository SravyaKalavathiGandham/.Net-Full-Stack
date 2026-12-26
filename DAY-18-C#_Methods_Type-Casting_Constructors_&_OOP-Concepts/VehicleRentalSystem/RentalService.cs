using System;
using System.Collections.Generic;
using System.Linq;

namespace VehicleRentalSystem
{
    public class RentalService
    {
        public List<Vehicle> Vehicles { get; } = new List<Vehicle>();
        public List<Customer> Customers { get; } = new List<Customer>();
        public List<Rental> Bookings { get; } = new List<Rental>();
        private int _nextBookingId = 1001;

        // --- Method Overloading: 1. Variation in Number of Parameters (Static) ---
        public static decimal CalculateBill(decimal price)
        {
            return price;
        }

        public static decimal CalculateBill(decimal price, int days)
        {
            return price * days;
        }

        public static decimal CalculateBill(decimal price, int days, decimal discount)
        {
            decimal subtotal = price * days;
            return subtotal - (subtotal * discount / 100m);
        }

        // --- Method Overloading: 2. Variation in Data Types (Non-Static) ---
        public Vehicle? SearchVehicle(int vehicleId)
        {
            return Vehicles.FirstOrDefault(v => v.VehicleId == vehicleId);
        }

        public List<Vehicle> SearchVehicle(string vehicleName)
        {
            return Vehicles.Where(v => v.VehicleName.Contains(vehicleName, StringComparison.OrdinalIgnoreCase)).ToList();
        }

        public List<Vehicle> SearchVehicle(decimal maximumRentalPrice)
        {
            return Vehicles.Where(v => v.RentalPricePerDay <= maximumRentalPrice).ToList();
        }

        // --- Method Overloading: 3. Variation in Order of Parameters (Non-Static) ---
        public void DisplayBooking(int bookingId, string customerName)
        {
            Console.WriteLine($"[Overload: int, string] Booking #{bookingId} -> Customer: {customerName}");
        }

        public void DisplayBooking(string customerName, int bookingId)
        {
            Console.WriteLine($"[Overload: string, int] Customer: {customerName} -> Booking #{bookingId}");
        }

        // --- Optional Parameters ---
        public void BookVehicle(int vehicleId, string customerName, int rentalDays = 1,
                                bool insuranceRequired = false, decimal discountPercentage = 0m)
        {
            Vehicle? v = SearchVehicle(vehicleId);
            if (v == null)
            {
                Console.WriteLine("Error: Vehicle not found.");
                return;
            }
            if (!v.IsAvailable)
            {
                Console.WriteLine($"Error: {v.VehicleName} is currently rented.");
                return;
            }
            if (!Vehicle.ValidateRentalDays(rentalDays))
            {
                Console.WriteLine($"Error: Rental days must be between 1 and {Vehicle.MAX_RENTAL_DAYS}.");
                return;
            }

            decimal baseAmount = v.RentalPricePerDay * rentalDays;
            decimal typeCharge = v.CalculateRental(rentalDays) - baseAmount;
            decimal extraInsurance = insuranceRequired ? 200m : 0m;
            decimal subtotal = baseAmount + typeCharge + extraInsurance;
            decimal discountAmount = subtotal * discountPercentage / 100m;
            decimal taxableAmount = subtotal - discountAmount;
            decimal gstAmount = Vehicle.CalculateGST(taxableAmount);
            decimal finalAmount = taxableAmount + gstAmount;

            v.RentVehicle();
            Vehicle.totalBookings++;
            Vehicle.totalRevenue += finalAmount;

            var rental = new Rental(_nextBookingId++, customerName, v, rentalDays, discountPercentage)
            {
                ExtraCharge = typeCharge + extraInsurance,
                FinalAmount = finalAmount
            };
            Bookings.Add(rental);

            Console.WriteLine("\n========================================");
            Console.WriteLine("            RENTAL INVOICE");
            Console.WriteLine("========================================");
            Console.WriteLine($"Booking ID          : {rental.BookingId}");
            Console.WriteLine($"Customer Name       : {customerName}");
            Console.WriteLine($"Vehicle Name        : {v.VehicleName}");
            Console.WriteLine($"Rental Days         : {rentalDays}");
            Console.WriteLine($"\nBase Rental Amount  : Rs. {baseAmount}");
            Console.WriteLine($"Vehicle Extra Charge: Rs. {typeCharge}");
            if (insuranceRequired)
                Console.WriteLine($"Optional Insurance  : Rs. {extraInsurance}");
            Console.WriteLine($"Subtotal            : Rs. {subtotal}");
            Console.WriteLine($"Discount ({discountPercentage}%)     : Rs. {discountAmount}");
            Console.WriteLine($"Taxable Amount      : Rs. {taxableAmount}");
            Console.WriteLine($"GST ({Vehicle.GST_RATE}%)           : Rs. {gstAmount}");
            Console.WriteLine($"Final Rental Amount : Rs. {finalAmount}");
            Console.WriteLine("\nVehicle Booked Successfully!");
        }
    }
}
