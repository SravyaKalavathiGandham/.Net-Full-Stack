using CourierManagement.Exceptions;
using CourierManagement.Models;

namespace CourierManagement.Services
{
    public class ShipmentService
    {
        private const int MaxDailyShipments = 20;
        private const int MaxCustomers = 50;

        private readonly Customer[] _customers = new Customer[MaxCustomers];
        private int _customerCount = 0;

        private readonly Shipment[] _shipments = new Shipment[MaxDailyShipments];
        private int _shipmentCount = 0;
        private int _idSequence = 1001;

        public ShipmentService()
        {
            // Seed sample customer
            _customers[_customerCount++] = new Customer(
                "C101", "Ravi Kumar", "ravi@example.com", "9876543210", "Vijayawada");
            _customers[_customerCount++] = new Customer(
                "C102", "Sai Kumar", "sai@example.com", "9876501234", "Hyderabad");
        }

        public string GenerateShipmentId() => $"SH{_idSequence++}";

        public void RegisterCustomer(Customer customer)
        {
            if (_customerCount >= MaxCustomers)
                throw new InvalidOperationException("Customer storage limit reached.");

            _customers[_customerCount++] = customer;
        }

        public void AddShipment(Shipment shipment)
        {
            if (_shipmentCount >= MaxDailyShipments)
                throw new DeliveryLimitExceededException();

            _shipments[_shipmentCount++] = shipment;
        }

        public Shipment FindShipmentById(string shipmentId)
        {
            for (int i = 0; i < _shipmentCount; i++)
            {
                if (_shipments[i].ShipmentId.Equals(shipmentId, StringComparison.OrdinalIgnoreCase))
                    return _shipments[i];
            }

            throw new ShipmentNotFoundException();
        }

        public Shipment[] GetAllShipments()
        {
            Shipment[] result = new Shipment[_shipmentCount];
            Array.Copy(_shipments, result, _shipmentCount);
            return result;
        }

        // Early Binding – Method Overloading
        public decimal CalculateCharge(double weight)
        {
            return (decimal)weight * 50m;
        }

        public decimal CalculateCharge(double weight, double distance)
        {
            return (decimal)weight * 50m + (decimal)distance * 2m;
        }

        public decimal CalculateCharge(double weight, double distance, decimal insuranceCharge)
        {
            return (decimal)weight * 50m + (decimal)distance * 2m + insuranceCharge;
        }

        // Named Tuple: Billing with 18% GST
        public (decimal Subtotal, decimal GstAmount, decimal FinalAmount) CalculateShipmentBill(
            decimal deliveryCharge,
            decimal insuranceCharge,
            decimal customsCharge)
        {
            decimal subtotal = deliveryCharge + insuranceCharge + customsCharge;
            decimal gstAmount = Math.Round(subtotal * 0.18m, 2);
            decimal finalAmount = subtotal + gstAmount;
            return (subtotal, gstAmount, finalAmount);
        }

        // Named Tuple: Shipment Statistics
        public (int Total, int Delivered, int Pending, int Cancelled) GetShipmentStatistics()
        {
            int delivered = 0, pending = 0, cancelled = 0;

            for (int i = 0; i < _shipmentCount; i++)
            {
                switch (_shipments[i].DeliveryStatus)
                {
                    case "Delivered":
                        delivered++;
                        break;
                    case "Cancelled":
                        cancelled++;
                        break;
                    default:
                        pending++;
                        break;
                }
            }

            return (_shipmentCount, delivered, pending, cancelled);
        }

        // Controlled demonstration of built-in exceptions & exception filters
        public void RunExceptionDemos()
        {
            Console.WriteLine("\n--- Built-in Exception & Filter Demos ---");

            // 1. DivideByZeroException
            try
            {
                int charge = 500;
                int divisor = 0;
                int res = charge / divisor;
                Console.WriteLine(res);
            }
            catch (DivideByZeroException ex)
            {
                Console.WriteLine($"Caught DivideByZeroException: {ex.Message}");
            }

            // 2. NullReferenceException
            try
            {
                Shipment? uninitialized = null;
                Console.WriteLine(uninitialized!.ShipmentId);
            }
            catch (NullReferenceException ex)
            {
                Console.WriteLine($"Caught NullReferenceException: {ex.Message}");
            }

            // 3. IndexOutOfRangeException
            try
            {
                var _ = _shipments[99];
            }
            catch (IndexOutOfRangeException ex)
            {
                Console.WriteLine($"Caught IndexOutOfRangeException: {ex.Message}");
            }

            // 4. FileNotFoundException
            try
            {
                File.ReadAllText("non_existent_report.txt");
            }
            catch (FileNotFoundException ex)
            {
                Console.WriteLine($"Caught FileNotFoundException: {ex.Message}");
            }

            // 5. ArgumentException with Exception Filter (when)
            try
            {
                throw new ArgumentException("Invalid priority level", "priority");
            }
            catch (ArgumentException ex) when (ex.ParamName == "priority")
            {
                Console.WriteLine($"Caught filtered ArgumentException: {ex.Message}");
            }
            finally
            {
                Console.WriteLine("Exception demo completed safely.");
            }
        }
    }
}
