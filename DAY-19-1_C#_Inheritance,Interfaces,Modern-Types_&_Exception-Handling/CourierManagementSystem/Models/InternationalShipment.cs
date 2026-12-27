using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class InternationalShipment : Shipment, ITrackable, IInsurable, IDeliverable
    {
        public string DestinationCountry { get; set; }
        public decimal CustomsCharge { get; set; }
        public decimal InternationalShippingCharge { get; set; }

        public InternationalShipment(
            string shipmentId,
            string senderName,
            string receiverName,
            string source,
            string destination,
            double weight,
            PackageDimensions dimensions,
            string destinationCountry,
            decimal customsCharge)
            : base(shipmentId, senderName, receiverName, source, destination, weight, dimensions)
        {
            DestinationCountry = destinationCountry;
            CustomsCharge = customsCharge;
            InternationalShippingCharge = (decimal)weight * 500m;
        }

        public override decimal CalculateDeliveryCharge()
        {
            // Rs. 500 per kg + Customs Charge
            InternationalShippingCharge = (decimal)Weight * 500m;
            return InternationalShippingCharge + CustomsCharge;
        }

        public void TrackShipment()
        {
            Console.WriteLine($"[TRACK] International Shipment {ShipmentId} -> {DestinationCountry} | Status: {DeliveryStatus} | Location: {GetCurrentLocation()}");
        }

        public string GetCurrentLocation()
        {
            return Tracking?.CurrentLocation ?? Source;
        }

        public decimal CalculateInsurance()
        {
            return Math.Round((decimal)Weight * 20m + 200m, 2);
        }

        public void DisplayInsuranceDetails()
        {
            Console.WriteLine($"International Insurance Charge : Rs. {CalculateInsurance()}");
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus("Delivered");
            Console.WriteLine($"International Shipment {ShipmentId} cleared customs and delivered to {DestinationCountry}.");
        }

        public override void DisplayShipmentDetails()
        {
            Console.WriteLine("Shipment Type       : International");
            base.DisplayShipmentDetails();
            Console.WriteLine($"Destination Country : {DestinationCountry}");
            Console.WriteLine($"Customs Charge      : Rs. {CustomsCharge}");
        }
    }
}
