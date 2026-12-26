using System;

namespace VehicleRentalSystem
{
    public class Car : Vehicle
    {
        public int NumberOfSeats { get; set; }
        public string FuelType { get; set; } = "Petrol";
        public bool IsACAvailable { get; set; }
        public const decimal INSURANCE_CHARGE = 500m;

        public Car(int vehicleId, string vehicleName, decimal rentalPricePerDay,
                   int numberOfSeats, string fuelType, bool isACAvailable)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            this.NumberOfSeats = numberOfSeats;
            this.FuelType = fuelType;
            this.IsACAvailable = isACAvailable;
        }

        public override decimal CalculateRental(int days)
        {
            decimal baseAmount = base.CalculateRental(days);
            return baseAmount + INSURANCE_CHARGE;
        }

        public override void DisplayVehicleDetails()
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine("           VEHICLE DETAILS");
            Console.WriteLine("========================================");
            base.DisplayVehicleDetails();
            Console.WriteLine($"Vehicle Type        : Car");
            Console.WriteLine($"Number of Seats     : {NumberOfSeats}");
            Console.WriteLine($"Fuel Type           : {FuelType}");
            Console.WriteLine($"AC Available        : {(IsACAvailable ? "Yes" : "No")}");
            Console.WriteLine($"Extra Charge        : Rs. {INSURANCE_CHARGE} (Insurance)");
        }
    }
}
