using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class ExpressShipment : DomesticShipment, ITrackable, IDeliverable, IInsurable
    {
        public string PriorityLevel { get; set; }
        public int ExpectedDeliveryHours { get; set; }

        public ExpressShipment(
            string shipmentId,
            string senderName,
            string receiverName,
            string source,
            string destination,
            double weight,
            PackageDimensions dimensions,
            double distance,
            string state,
            string priorityLevel,
            int expectedDeliveryHours)
            : base(shipmentId, senderName, receiverName, source, destination, weight, dimensions, distance, state)
        {
            PriorityLevel = priorityLevel;
            ExpectedDeliveryHours = expectedDeliveryHours;
        }

        public override decimal CalculateDeliveryCharge()
        {
            // Domestic Charge + Rs. 200
            return base.CalculateDeliveryCharge() + 200m;
        }

        public decimal CalculateInsurance()
        {
            return 100m;
        }

        public void DisplayInsuranceDetails()
        {
            Console.WriteLine($"Express Insurance Charge : Rs. {CalculateInsurance()}");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"[TRACK] Express Shipment {ShipmentId} | Status: {DeliveryStatus} | Location: {GetCurrentLocation()}");
        }

        public string GetCurrentLocation()
        {
            return Tracking?.CurrentLocation ?? Source;
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
            Console.WriteLine($"Express Shipment {ShipmentId} delivered within {ExpectedDeliveryHours} hours.");
        }

        public override void DisplayShipmentDetails()
        {
            Console.WriteLine("Shipment Type   : Express");
            // Calling Shipment base info via DomesticShipment display
            Console.WriteLine($"Shipment ID     : {ShipmentId}");
            Console.WriteLine($"Sender Name     : {SenderName}");
            Console.WriteLine($"Receiver Name   : {ReceiverName}");
            Console.WriteLine($"Source          : {Source}");
            Console.WriteLine($"Destination     : {Destination}");
            Console.WriteLine($"State           : {State}");
            Console.WriteLine($"Distance        : {Distance} km");
            Console.WriteLine($"Priority Level  : {PriorityLevel}");
            Console.WriteLine($"Expected Time   : {ExpectedDeliveryHours} hours");
            Console.WriteLine($"Package Weight  : {Weight} kg");
            Console.WriteLine($"Booking Date    : {BookingDate:dd-MM-yyyy HH:mm}");
            Console.WriteLine($"Delivery Status : {DeliveryStatus}");
        }
    }
}
