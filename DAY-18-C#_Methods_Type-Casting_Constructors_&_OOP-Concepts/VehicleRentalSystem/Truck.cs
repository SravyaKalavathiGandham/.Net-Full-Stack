using System;

namespace VehicleRentalSystem
{
    public class Truck : Vehicle
    {
        public double LoadingCapacity { get; set; }
        public int NumberOfWheels { get; set; }
        public double MaximumLoad { get; set; }
        public const decimal LOADING_CHARGE = 1000m;

        public Truck(int vehicleId, string vehicleName, decimal rentalPricePerDay,
                     double loadingCapacity, int numberOfWheels, double maximumLoad)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            this.LoadingCapacity = loadingCapacity;
            this.NumberOfWheels = numberOfWheels;
            this.MaximumLoad = maximumLoad;
        }

        public override decimal CalculateRental(int days)
        {
            decimal baseAmount = base.CalculateRental(days);
            return baseAmount + LOADING_CHARGE;
        }

        public override void DisplayVehicleDetails()
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine("           VEHICLE DETAILS");
            Console.WriteLine("========================================");
            base.DisplayVehicleDetails();
            Console.WriteLine($"Vehicle Type        : Truck");
            Console.WriteLine($"Loading Capacity    : {LoadingCapacity} Tons");
            Console.WriteLine($"Number of Wheels    : {NumberOfWheels}");
            Console.WriteLine($"Maximum Load        : {MaximumLoad} Tons");
            Console.WriteLine($"Extra Charge        : Rs. {LOADING_CHARGE} (Loading)");
        }
    }
}
