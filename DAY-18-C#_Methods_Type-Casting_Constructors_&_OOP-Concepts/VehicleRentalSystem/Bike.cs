using System;

namespace VehicleRentalSystem
{
    public class Bike : Vehicle
    {
        public int EngineCapacity { get; set; }
        public bool HelmetAvailable { get; set; }
        public double Mileage { get; set; }
        public const decimal HELMET_CHARGE = 100m;

        public Bike(int vehicleId, string vehicleName, decimal rentalPricePerDay,
                    int engineCapacity, bool helmetAvailable, double mileage)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            this.EngineCapacity = engineCapacity;
            this.HelmetAvailable = helmetAvailable;
            this.Mileage = mileage;
        }

        public override decimal CalculateRental(int days)
        {
            decimal baseAmount = base.CalculateRental(days);
            return baseAmount + HELMET_CHARGE;
        }

        public override void DisplayVehicleDetails()
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine("           VEHICLE DETAILS");
            Console.WriteLine("========================================");
            base.DisplayVehicleDetails();
            Console.WriteLine($"Vehicle Type        : Bike");
            Console.WriteLine($"Engine Capacity     : {EngineCapacity} cc");
            Console.WriteLine($"Helmet Available    : {(HelmetAvailable ? "Yes" : "No")}");
            Console.WriteLine($"Mileage             : {Mileage} km/l");
            Console.WriteLine($"Extra Charge        : Rs. {HELMET_CHARGE} (Helmet)");
        }
    }
}
