using CourierManagement.Exceptions;
using CourierManagement.Interfaces;
using CourierManagement.Models;
using CourierManagement.Services;
using CourierManagement.Utilities;
using Microsoft.CSharp.RuntimeBinder;

namespace CourierManagementSystem
{
    class Program
    {
        static void Main()
        {
            ShipmentService shipmentService = new ShipmentService();
            DeliveryService deliveryService = new DeliveryService();

            // Run quick startup demos showing Records, Structs, Dynamic & Early/Late binding
            RunConceptQuickDemos(shipmentService, deliveryService);

            bool exit = false;
            while (!exit)
            {
                Console.WriteLine("\n========================================");
                Console.WriteLine("     COURIER AND LOGISTICS SYSTEM");
                Console.WriteLine("========================================");
                Console.WriteLine("1. Register Customer");
                Console.WriteLine("2. Book Domestic Shipment");
                Console.WriteLine("3. Book International Shipment");
                Console.WriteLine("4. Book Express Shipment");
                Console.WriteLine("5. Display All Shipments");
                Console.WriteLine("6. Track Shipment");
                Console.WriteLine("7. Calculate Delivery Charges");
                Console.WriteLine("8. Calculate Package Dimensions");
                Console.WriteLine("9. Update Delivery Status");
                Console.WriteLine("10. Cancel Shipment");
                Console.WriteLine("11. Display Shipment Statistics");
                Console.WriteLine("12. Run Exception Handling Demos");
                Console.WriteLine("0. Exit");
                Console.Write("Enter your choice: ");

                string? choice = Console.ReadLine();

                try
                {
                    switch (choice)
                    {
                        case "1":
                            RegisterCustomer(shipmentService);
                            break;
                        case "2":
                            BookShipment(shipmentService, "Domestic");
                            break;
                        case "3":
                            BookShipment(shipmentService, "International");
                            break;
                        case "4":
                            BookShipment(shipmentService, "Express");
                            break;
                        case "5":
                            DisplayAllShipments(shipmentService);
                            break;
                        case "6":
                            TrackShipment(shipmentService, deliveryService);
                            break;
                        case "7":
                            ShowChargeOverloads(shipmentService);
                            break;
                        case "8":
                            CalculateDimensions();
                            break;
                        case "9":
                            UpdateStatus(shipmentService);
                            break;
                        case "10":
                            CancelShipment(shipmentService);
                            break;
                        case "11":
                            ShowStatistics(shipmentService);
                            break;
                        case "12":
                            shipmentService.RunExceptionDemos();
                            break;
                        case "0":
                            exit = true;
                            Console.WriteLine("Exiting Courier Management System. Goodbye!");
                            break;
                        default:
                            Console.WriteLine("Invalid choice. Please enter a number from 0 to 12.");
                            break;
                    }
                }
                catch (InvalidWeightException ex)
                {
                    Console.WriteLine($"\nException: InvalidWeightException\nMessage: {ex.Message}\n");
                }
                catch (ShipmentNotFoundException ex)
                {
                    Console.WriteLine($"\nException: ShipmentNotFoundException\nMessage: {ex.Message}\n");
                }
                catch (InvalidDestinationException ex)
                {
                    Console.WriteLine($"\nException: InvalidDestinationException\nMessage: {ex.Message}\n");
                }
                catch (DeliveryLimitExceededException ex)
                {
                    Console.WriteLine($"\nException: DeliveryLimitExceededException\nMessage: {ex.Message}\n");
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"\nUnexpected Error: {ex.Message}");
                }
                finally
                {
                    Console.WriteLine("--- Operation cycle complete ---");
                }
            }
        }

        static void RunConceptQuickDemos(ShipmentService shipmentService, DeliveryService deliveryService)
        {
            Console.WriteLine("=== MODERN C# CONCEPTS VERIFICATION ===");

            // 1. Records: Equality & with expression
            Customer c1 = new Customer("C201", "Ravi Kumar", "ravi@mail.com", "9999999999", "Vijayawada");
            Customer c2 = new Customer("C201", "Ravi Kumar", "ravi@mail.com", "9999999999", "Vijayawada");
            Customer c3 = c1 with { Address = "Hyderabad" };

            Console.WriteLine($"Customer 1: {c1.CustomerName}, {c1.Address}");
            Console.WriteLine($"Customer 2: {c2.CustomerName}, {c2.Address}");
            Console.WriteLine($"Record Equality: {c1 == c2}");
            Console.WriteLine($"Original Address: {c1.Address} | Updated Address: {c3.Address}");

            // 2. Struct value-type behavior
            PackageDimensions d1 = new PackageDimensions(50, 40, 30);
            PackageDimensions d2 = d1;
            d2.Length = 100;
            Console.WriteLine($"\nStruct Original Length: {d1.Length} cm | Copied Modified Length: {d2.Length} cm");

            // 3. Dynamic type & runtime error handling
            Console.WriteLine("\n--- Dynamic Type Demo ---");
            deliveryService.DisplayTrackingInformation(1001);
            deliveryService.DisplayTrackingInformation("TRK-SH1001");
            deliveryService.DisplayTrackingInformation(new TrackingDetails("TRK-SH1001", "Vijayawada", "Booked", DateTime.Now));
            deliveryService.DisplayTrackingInformation(true);

            try
            {
                dynamic dyn = 123;
                Console.WriteLine(dyn.NonExistentProperty);
            }
            catch (RuntimeBinderException ex)
            {
                Console.WriteLine($"Caught RuntimeBinderException on invalid dynamic access: {ex.Message}");
            }
        }

        static void RegisterCustomer(ShipmentService service)
        {
            string id = InputHelper.ReadNonEmptyString("Customer ID: ");
            string name = InputHelper.ReadNonEmptyString("Customer Name: ");
            string email = InputHelper.ReadNonEmptyString("Email: ");
            string phone = InputHelper.ReadNonEmptyString("Phone Number: ");
            string address = InputHelper.ReadNonEmptyString("Address: ");

            service.RegisterCustomer(new Customer(id, name, email, phone, address));
            Console.WriteLine("Customer registered successfully!");
        }

        static void BookShipment(ShipmentService service, string type)
        {
            string id = service.GenerateShipmentId();
            string sender = InputHelper.ReadNonEmptyString("Sender Name: ");
            string receiver = InputHelper.ReadNonEmptyString("Receiver Name: ");
            string source = InputHelper.ReadNonEmptyString("Source City: ");
            string destination = InputHelper.ReadNonEmptyString("Destination City: ");
            double weight = InputHelper.ReadDouble("Package Weight (kg): ");

            double length = InputHelper.ReadDouble("Length (cm): ");
            double width = InputHelper.ReadDouble("Width (cm): ");
            double height = InputHelper.ReadDouble("Height (cm): ");
            PackageDimensions dims = new PackageDimensions(length, width, height);

            Shipment shipment;
            decimal insurance = 0m;
            decimal customs = 0m;

            if (type == "Domestic")
            {
                double distance = InputHelper.ReadDouble("Distance (km): ");
                string state = InputHelper.ReadNonEmptyString("State: ");
                shipment = new DomesticShipment(id, sender, receiver, source, destination, weight, dims, distance, state);
            }
            else if (type == "International")
            {
                string country = InputHelper.ReadNonEmptyString("Destination Country: ");
                customs = InputHelper.ReadDecimal("Customs Charge (Rs.): ");
                var intl = new InternationalShipment(id, sender, receiver, source, destination, weight, dims, country, customs);
                insurance = intl.CalculateInsurance();
                shipment = intl;
            }
            else
            {
                double distance = InputHelper.ReadDouble("Distance (km): ");
                string state = InputHelper.ReadNonEmptyString("State: ");
                string priority = InputHelper.ReadNonEmptyString("Priority Level (High/Critical): ");
                int hours = InputHelper.ReadInt("Expected Delivery Hours: ");
                var exp = new ExpressShipment(id, sender, receiver, source, destination, weight, dims, distance, state, priority, hours);
                insurance = exp.CalculateInsurance();
                shipment = exp;
            }

            service.AddShipment(shipment);

            // Late Binding via base class reference
            decimal deliveryCharge = shipment.CalculateDeliveryCharge();
            var bill = service.CalculateShipmentBill(deliveryCharge - customs, insurance, customs);

            Console.WriteLine("\n========================================");
            Console.WriteLine("       SHIPMENT BOOKING DETAILS");
            Console.WriteLine("========================================");
            shipment.DisplayShipmentDetails();

            Console.WriteLine("\n========================================");
            Console.WriteLine("           SHIPMENT INVOICE");
            Console.WriteLine("========================================");
            Console.WriteLine($"Base Delivery Charge : Rs. {(type == "Express" ? deliveryCharge - 200m : deliveryCharge - customs)}");
            if (type == "Express") Console.WriteLine($"Express Charge       : Rs. 200");
            if (customs > 0) Console.WriteLine($"Customs Charge       : Rs. {customs}");
            Console.WriteLine($"Insurance Charge     : Rs. {insurance}");
            Console.WriteLine($"Subtotal             : Rs. {bill.Subtotal}");
            Console.WriteLine($"GST (18%)            : Rs. {bill.GstAmount}");
            Console.WriteLine($"Final Amount         : Rs. {bill.FinalAmount}");
            Console.WriteLine("Shipment Booked Successfully!");
        }

        static void DisplayAllShipments(ShipmentService service)
        {
            var shipments = service.GetAllShipments();
            if (shipments.Length == 0)
            {
                Console.WriteLine("No shipments booked yet.");
                return;
            }

            foreach (var s in shipments)
            {
                Console.WriteLine("\n----------------------------------------");
                s.DisplayShipmentDetails();
            }
        }

        static void TrackShipment(ShipmentService service, DeliveryService deliveryService)
        {
            string id = InputHelper.ReadNonEmptyString("Enter Shipment ID to Track: ");
            Shipment s = service.FindShipmentById(id);

            if (s is ITrackable trackable)
                deliveryService.ProcessTracking(trackable);
            else
                Console.WriteLine($"Domestic Shipment {s.ShipmentId} | Status: {s.DeliveryStatus} | Source: {s.Source}");
        }

        static void ShowChargeOverloads(ShipmentService service)
        {
            double weight = InputHelper.ReadDouble("Enter Weight (kg): ");
            double distance = InputHelper.ReadDouble("Enter Distance (km): ");
            decimal insurance = InputHelper.ReadDecimal("Enter Insurance Charge (Rs.): ");

            Console.WriteLine($"CalculateCharge(weight)                   : Rs. {service.CalculateCharge(weight)}");
            Console.WriteLine($"CalculateCharge(weight, distance)         : Rs. {service.CalculateCharge(weight, distance)}");
            Console.WriteLine($"CalculateCharge(weight, distance, ins.)   : Rs. {service.CalculateCharge(weight, distance, insurance)}");
        }

        static void CalculateDimensions()
        {
            double l = InputHelper.ReadDouble("Length (cm): ");
            double w = InputHelper.ReadDouble("Width (cm): ");
            double h = InputHelper.ReadDouble("Height (cm): ");
            PackageDimensions dims = new PackageDimensions(l, w, h);
            dims.DisplayDimensions();
        }

        static void UpdateStatus(ShipmentService service)
        {
            string id = InputHelper.ReadNonEmptyString("Enter Shipment ID: ");
            Shipment s = service.FindShipmentById(id);
            string status = InputHelper.ReadNonEmptyString("New Status (Booked / In Transit / Out for Delivery / Delivered / Cancelled): ");
            s.UpdateDeliveryStatus(status);
            Console.WriteLine("Status updated successfully!");
        }

        static void CancelShipment(ShipmentService service)
        {
            string id = InputHelper.ReadNonEmptyString("Enter Shipment ID to Cancel: ");
            Shipment s = service.FindShipmentById(id);
            s.UpdateDeliveryStatus("Cancelled");
            Console.WriteLine($"Shipment {s.ShipmentId} has been cancelled.");
        }

        static void ShowStatistics(ShipmentService service)
        {
            // Tuple deconstruction
            var (total, delivered, pending, cancelled) = service.GetShipmentStatistics();
            Console.WriteLine("\n--- Shipment Statistics ---");
            Console.WriteLine($"Total Shipments     : {total}");
            Console.WriteLine($"Delivered Shipments : {delivered}");
            Console.WriteLine($"Pending Shipments   : {pending}");
            Console.WriteLine($"Cancelled Shipments : {cancelled}");
        }
    }
}

