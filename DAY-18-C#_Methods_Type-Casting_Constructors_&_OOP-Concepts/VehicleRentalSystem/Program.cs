using System;

namespace VehicleRentalSystem
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("=== VEHICLE RENTAL MANAGEMENT SYSTEM INITIALIZATION ===\n");

            // 1. Private Constructor Demo
            RentalConfiguration config = RentalConfiguration.CreateConfiguration();
            config.DisplayConfig();

            RentalService service = new RentalService();

            // 2. Create at least 2 objects of each vehicle type (Upcasting + Init-Only property)
            Car car1 = new Car(101, "Hyundai Creta", 1500m, 5, "Petrol", true) { RegistrationNumber = "AP39AB1234", VehicleColor = "White" };
            Car car2 = new Car(102, "Maruti Swift", 1000m, 5, "Petrol", true) { RegistrationNumber = "AP39CD5678", VehicleColor = "Red" };
            Bike bike1 = new Bike(201, "Royal Enfield", 500m, 350, true, 35.0) { RegistrationNumber = "AP39EF1111", VehicleColor = "Black" };
            Bike bike2 = new Bike(202, "Honda Activa", 300m, 110, true, 50.0) { RegistrationNumber = "AP39GH2222", VehicleColor = "Blue" };
            Truck truck1 = new Truck(301, "Tata Ace", 3000m, 1.5, 4, 2.0) { RegistrationNumber = "AP39IJ3333", VehicleColor = "Yellow" };
            Truck truck2 = new Truck(302, "Ashok Leyland", 4500m, 5.0, 6, 6.0) { RegistrationNumber = "AP39KL4444", VehicleColor = "Grey" };

            // Copy Constructor Demo
            Vehicle carCopy = new Vehicle(car1, 103);

            service.Vehicles.AddRange(new Vehicle[] { car1, car2, bike1, bike2, truck1, truck2, carCopy });

            // 3. Demonstrate Type Casting (Implicit, Explicit, Upcasting, Downcasting)
            RunTypeCastingDemo(car1, bike1, truck1);

            // 4. Demonstrate Method Parameters & Overloading
            RunParametersAndOverloadingDemo(service);

            // 5. Menu-Driven Application
            bool exit = false;
            while (!exit)
            {
                Console.WriteLine("\n========================================");
                Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
                Console.WriteLine("========================================");
                Console.WriteLine("1. Add Vehicle");
                Console.WriteLine("2. Display All Vehicles");
                Console.WriteLine("3. Display Available Vehicles");
                Console.WriteLine("4. Register Customer");
                Console.WriteLine("5. Search Vehicle");
                Console.WriteLine("6. Book Vehicle");
                Console.WriteLine("7. Return Vehicle");
                Console.WriteLine("8. Calculate Rental Bill");
                Console.WriteLine("9. Display Booking History");
                Console.WriteLine("10. Display Company Statistics");
                Console.WriteLine("11. Exit");
                Console.Write("Enter your choice: ");

                if (!int.TryParse(Console.ReadLine(), out int choice))
                {
                    Console.WriteLine("Invalid input. Please enter a number.");
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        AddVehicleMenu(service);
                        break;
                    case 2:
                        foreach (var v in service.Vehicles) v.DisplayVehicleDetails();
                        break;
                    case 3:
                        foreach (var v in service.Vehicles)
                            if (v.IsAvailable) v.DisplayVehicleDetails();
                        break;
                    case 4:
                        RegisterCustomerMenu(service);
                        break;
                    case 5:
                        SearchVehicleMenu(service);
                        break;
                    case 6:
                        BookVehicleMenu(service);
                        break;
                    case 7:
                        ReturnVehicleMenu(service);
                        break;
                    case 8:
                        CalculateBillMenu();
                        break;
                    case 9:
                        foreach (var b in service.Bookings)
                            service.DisplayBooking(b.BookingId, b.CustomerName);
                        break;
                    case 10:
                        Vehicle.DisplayStatistics();
                        break;
                    case 11:
                        exit = true;
                        Console.WriteLine("Thank you for using AP Drive Vehicle Rentals!");
                        break;
                    default:
                        Console.WriteLine("Invalid choice. Select 1-11.");
                        break;
                }
            }
        }

        static void RunTypeCastingDemo(Car car, Bike bike, Truck truck)
        {
            Console.WriteLine("\n--- TYPE CASTING DEMO ---");
            // Implicit
            byte b = 100; int i = b; long l = i; double d = i; char ch = 'A'; int ascii = ch;
            Console.WriteLine($"Implicit: byte({b})->int({i})->long({l}), int->double({d}), char('{ch}')->int({ascii})");

            // Explicit
            double dbl = 123.78; int fromDbl = (int)dbl;
            decimal dec = 456.99m; int fromDec = (int)dec;
            long lng = 987654L; int fromLng = (int)lng;
            int num = 66; char fromInt = (char)num;
            Console.WriteLine($"Explicit: double({dbl})->int({fromDbl}), decimal({dec})->int({fromDec}), long({lng})->int({fromLng}), int({num})->char('{fromInt}')");

            // Upcasting & Downcasting with 'is' pattern matching
            Vehicle vRef = car; // Upcasting
            if (vRef is Car c) Console.WriteLine($"Downcast success: Car seats = {c.NumberOfSeats}, Fuel = {c.FuelType}");
            Vehicle vBike = bike;
            if (vBike is Bike bk) Console.WriteLine($"Downcast success: Bike engine = {bk.EngineCapacity}cc");
            Vehicle vTruck = truck;
            if (vTruck is Truck tr) Console.WriteLine($"Downcast success: Truck wheels = {tr.NumberOfWheels}");
        }

        static void RunParametersAndOverloadingDemo(RentalService service)
        {
            Console.WriteLine("\n--- PARAMETERS & OVERLOADING DEMO ---");
            // params
            Console.WriteLine($"params (0 args): Rs. {Rental.CalculateTotalAdditionalCharges()}");
            Console.WriteLine($"params (2 args): Rs. {Rental.CalculateTotalAdditionalCharges(100m, 500m)}");
            Console.WriteLine($"params (3 args): Rs. {Rental.CalculateTotalAdditionalCharges(100m, 500m, 200m)}");
            Console.WriteLine($"params (5 args): Rs. {Rental.CalculateTotalAdditionalCharges(100m, 500m, 200m, 50m, 150m)}");

            // in parameter
            decimal p = 1500m;
            Rental.DisplayRentalPrice(in p);

            // Named arguments in different orders
            Customer sample = new Customer();
            sample.RegisterCustomer(city: "Vijayawada", age: 25, customerName: "Ravi Kumar", phoneNumber: "9876543210", email: "ravi@example.com");
            sample.CustomerPin = "1234";
            service.Customers.Add(sample);

            // Static overloading
            Console.WriteLine($"Static CalculateBill(1000): {RentalService.CalculateBill(1000m)}");
            Console.WriteLine($"Static CalculateBill(1000, 3): {RentalService.CalculateBill(1000m, 3)}");
            Console.WriteLine($"Static CalculateBill(1000, 3, 10): {RentalService.CalculateBill(1000m, 3, 10m)}");
        }

        static void AddVehicleMenu(RentalService service)
        {
            Console.Write("Vehicle ID: "); int.TryParse(Console.ReadLine(), out int id);
            Console.Write("Vehicle Name: "); string name = Console.ReadLine() ?? "Unnamed";
            Console.Write("Price/Day: "); decimal.TryParse(Console.ReadLine(), out decimal price);
            Console.Write("Reg Number: "); string reg = Console.ReadLine() ?? "AP00XX0000";
            service.Vehicles.Add(new Car(id, name, price, 5, "Petrol", true) { RegistrationNumber = reg });
            Console.WriteLine("Vehicle added successfully!");
        }

        static void RegisterCustomerMenu(RentalService service)
        {
            var c = new Customer();
            Console.Write("Name: "); string name = Console.ReadLine() ?? "";
            Console.Write("Email: "); string email = Console.ReadLine() ?? "";
            Console.Write("Phone: "); string phone = Console.ReadLine() ?? "";
            Console.Write("Age: "); int.TryParse(Console.ReadLine(), out int age);
            Console.Write("City: "); string city = Console.ReadLine() ?? "";
            c.RegisterCustomer(name, email, phone, age, city);
            Console.Write("Enter 4-digit PIN: ");
            c.CustomerPin = Console.ReadLine() ?? "";
            service.Customers.Add(c);
        }

        static void SearchVehicleMenu(RentalService service)
        {
            Console.Write("Enter Vehicle ID to search: ");
            if (int.TryParse(Console.ReadLine(), out int id))
            {
                var found = service.SearchVehicle(id);
                if (found != null) found.DisplayVehicleDetails();
                else Console.WriteLine("Vehicle not found.");
            }
        }

        static void BookVehicleMenu(RentalService service)
        {
            Console.Write("Vehicle ID: "); int.TryParse(Console.ReadLine(), out int id);
            Console.Write("Customer Name: "); string cname = Console.ReadLine() ?? "Guest";
            Console.Write("Rental Days: "); int.TryParse(Console.ReadLine(), out int days);
            Console.Write("Discount %: "); decimal.TryParse(Console.ReadLine(), out decimal disc);
            service.BookVehicle(id, cname, days, insuranceRequired: false, discountPercentage: disc);
        }

        static void ReturnVehicleMenu(RentalService service)
        {
            Console.Write("Enter Vehicle ID to return: ");
            if (int.TryParse(Console.ReadLine(), out int id))
            {
                var v = service.SearchVehicle(id);
                if (v != null) v.ReturnVehicle();
                else Console.WriteLine("Vehicle not found.");
            }
        }

        static void CalculateBillMenu()
        {
            Console.Write("Price/Day: "); decimal.TryParse(Console.ReadLine(), out decimal price);
            Console.Write("Days: "); int.TryParse(Console.ReadLine(), out int days);
            Rental.CalculateRentalBill(price, days, out decimal baseAmt, out decimal gst, out decimal finalAmt);
            Console.WriteLine($"Base Rental Amount : Rs. {baseAmt}");
            Console.WriteLine($"GST Amount         : Rs. {gst}");
            Console.WriteLine($"Final Rental Amount: Rs. {finalAmt}");
        }
    }
}
