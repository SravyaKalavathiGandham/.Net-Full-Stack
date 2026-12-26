using System;

namespace VehicleRentalSystem
{
    public class Rental
    {
        public int BookingId { get; set; }
        public string CustomerName { get; set; } = string.Empty;
        public Vehicle RentedVehicle { get; set; }
        public int RentalDays { get; set; }
        public decimal ExtraCharge { get; set; }
        public decimal DiscountPercentage { get; set; }
        public decimal FinalAmount { get; set; }

        public Rental(int bookingId, string customerName, Vehicle vehicle, int rentalDays, decimal discountPercentage = 0m)
        {
            this.BookingId = bookingId;
            this.CustomerName = customerName;
            this.RentedVehicle = vehicle;
            this.RentalDays = rentalDays;
            this.DiscountPercentage = discountPercentage;
        }

        // Computed Properties (expression-bodied)
        public decimal TotalRentalAmount => RentedVehicle.RentalPricePerDay * RentalDays;
        public decimal GSTAmount => TotalRentalAmount * Vehicle.GST_RATE / 100m;

        // out Parameter
        public static void CalculateRentalBill(decimal rentalPricePerDay, int rentalDays,
                                               out decimal baseAmount, out decimal gstAmount, out decimal finalAmount)
        {
            baseAmount = rentalPricePerDay * rentalDays;
            gstAmount = Vehicle.CalculateGST(baseAmount);
            finalAmount = baseAmount + gstAmount;
        }

        // in Parameter (read-only reference, cannot be reassigned inside method)
        public static void DisplayRentalPrice(in decimal rentalPrice)
        {
            // rentalPrice = 999m; // <-- Compile Error: Cannot assign to 'in' variable
            Console.WriteLine($"[in Parameter] Fixed Rental Price/Day: Rs. {rentalPrice}");
        }

        // params Parameter
        public static decimal CalculateTotalAdditionalCharges(params decimal[] charges)
        {
            decimal total = 0m;
            foreach (decimal c in charges)
            {
                total += c;
            }
            return total;
        }
    }
}
