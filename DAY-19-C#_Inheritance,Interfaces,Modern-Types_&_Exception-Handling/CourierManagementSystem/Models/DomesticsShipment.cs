namespace CourierManagement.Models
{
    public class DomesticShipment : Shipment
    {
        public double Distance { get; set; }
        public string State { get; set; }

        public DomesticShipment(
            string shipmentId,
            string senderName,
            string receiverName,
            string source,
            string destination,
            double weight,
            PackageDimensions dimensions,
            double distance,
            string state)
            : base(shipmentId, senderName, receiverName, source, destination, weight, dimensions)
        {
            Distance = distance;
            State = state;
        }

        public override decimal CalculateDeliveryCharge()
        {
            // Rs. 50 per kg
            return (decimal)Weight * 50m;
        }

        public override void DisplayShipmentDetails()
        {
            Console.WriteLine("Shipment Type   : Domestic");
            base.DisplayShipmentDetails();
            Console.WriteLine($"State           : {State}");
            Console.WriteLine($"Distance        : {Distance} km");
        }
    }
}
