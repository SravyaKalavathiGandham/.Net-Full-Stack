using System;

namespace VehicleRentalSystem
{
    public class Vehicle
    {
        // --- Instance Fields ---
        protected int vehicleId;
        protected string vehicleName = string.Empty;
        protected string registrationNumber = string.Empty;
        protected decimal rentalPricePerDay;
        protected bool isAvailable;

        // --- Static Fields (Shared across all objects) ---
        public static string companyName;
        public static int totalVehicles;
        public static int totalBookings;
        public static decimal totalRevenue;

        // --- Constant Fields ---
        public const decimal GST_RATE = 18m;
        public const int MAX_RENTAL_DAYS = 30;

        // --- Readonly Field (Initialized only in constructor) ---
        public readonly DateTime registrationDate;

        // --- Static Constructor (Runs ONCE automatically before first use) ---
        static Vehicle()
        {
            companyName = "AP Drive Vehicle Rentals";
            totalVehicles = 0;
            totalBookings = 0;
            totalRevenue = 0m;
            Console.WriteLine("[Static Constructor] Vehicle class initialized! Company: " + companyName);
        }

        // --- Properties ---
        // 1. Read-Only Property
        public int VehicleId => vehicleId;

        // 2. Read-Write Property with Validation
        public decimal RentalPricePerDay
        {
            get => rentalPricePerDay;
            set
            {
                if (value <= 0)
                {
                    Console.WriteLine("Validation Error: Rental price per day must be greater than zero.");
                }
                else
                {
                    rentalPricePerDay = value;
                }
            }
        }

        // 3. Auto-Implemented Properties
        public string VehicleName
        {
            get => vehicleName;
            set => vehicleName = value;
        }
        public string VehicleColor { get; set; } = "White";

        // 4. Init-Only Property
        public string RegistrationNumber
        {
            get => registrationNumber;
            init => registrationNumber = value;
        }

        public bool IsAvailable => isAvailable;

        // --- Constructors with 'this' & Constructor Chaining ---

        // 1. Parameterless Constructor
        public Vehicle() : this(0, "Default Vehicle", 500m)
        {
            Console.WriteLine("  -> [Constructor] Vehicle() parameterless constructor executed.");
        }

        // 2. 2-Parameter Constructor (chains to 3-parameter constructor)
        public Vehicle(int vehicleId, string vehicleName) : this(vehicleId, vehicleName, 500m)
        {
            Console.WriteLine("  -> [Constructor] Vehicle(id, name) executed.");
        }

        // 3. Parameterized Constructor (Master constructor - increments totalVehicles ONCE)
        public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
        {
            this.vehicleId = vehicleId;
            this.vehicleName = vehicleName;
            this.RentalPricePerDay = rentalPricePerDay;
            this.isAvailable = true;
            this.registrationDate = DateTime.Now;
            totalVehicles++; // Incremented ONLY ONCE per object
            Console.WriteLine($"  -> [Constructor] Vehicle(id, name, price) executed for ID: {this.vehicleId}.");
        }

        // 4. Copy Constructor
        public Vehicle(Vehicle existingVehicle, int newVehicleId)
        {
            this.vehicleId = newVehicleId;
            this.vehicleName = existingVehicle.vehicleName + " (Copy)";
            this.registrationNumber = existingVehicle.registrationNumber + "-C";
            this.rentalPricePerDay = existingVehicle.rentalPricePerDay;
            this.VehicleColor = existingVehicle.VehicleColor;
            this.isAvailable = true;
            this.registrationDate = DateTime.Now;
            totalVehicles++;
            Console.WriteLine($"  -> [Copy Constructor] Copied from ID {existingVehicle.vehicleId} to new ID {this.vehicleId}.");
        }

        // --- Static Methods ---
        public static void DisplayCompanyDetails()
        {
            Console.WriteLine($"\nCompany Name : {companyName}");
            Console.WriteLine($"GST Rate     : {GST_RATE}%");
            Console.WriteLine($"Max Days     : {MAX_RENTAL_DAYS} days");
        }

        public static void DisplayStatistics()
        {
            Console.WriteLine("\n========================================");
            Console.WriteLine("           COMPANY STATISTICS");
            Console.WriteLine("========================================");
            Console.WriteLine($"Company Name   : {companyName}");
            Console.WriteLine($"Total Vehicles : {totalVehicles}");
            Console.WriteLine($"Total Bookings : {totalBookings}");
            Console.WriteLine($"Total Revenue  : Rs. {totalRevenue:F2}");
            Console.WriteLine("========================================");
        }

        public static decimal CalculateGST(decimal amount)
        {
            return amount * GST_RATE / 100m;
        }

        public static bool ValidateRentalDays(int days)
        {
            return days >= 1 && days <= MAX_RENTAL_DAYS;
        }

        // --- Non-Static Methods ---
        public virtual decimal CalculateRental(int days)
        {
            return this.rentalPricePerDay * days;
        }

        public virtual void DisplayVehicleDetails()
        {
            Console.WriteLine($"Vehicle ID          : {this.vehicleId}");
            Console.WriteLine($"Vehicle Name        : {this.vehicleName}");
            Console.WriteLine($"Color               : {this.VehicleColor}");
            Console.WriteLine($"Registration Number : {this.registrationNumber}");
            Console.WriteLine($"Registration Date   : {this.registrationDate:dd-MM-yyyy}");
            Console.WriteLine($"Rental Price/Day    : Rs. {this.rentalPricePerDay}");
            Console.WriteLine($"Availability        : {(this.isAvailable ? "Available" : "Rented")}");
        }

        public void RentVehicle()
        {
            this.isAvailable = false;
        }

        public void ReturnVehicle()
        {
            this.isAvailable = true;
            Console.WriteLine($"Vehicle '{this.vehicleName}' (ID: {this.vehicleId}) is now Available.");
        }

        public void UpdateRentalPrice(decimal price)
        {
            this.RentalPricePerDay = price;
        }
    }
}
