using CourierManagement.Exceptions;

namespace CourierManagement.Models
{
    public class Shipment
    {
        public string ShipmentId { get; set; }
        public string SenderName { get; set; }
        public string ReceiverName { get; set; }
        public string Source { get; set; }
        public string Destination { get; set; }
        public double Weight { get; set; }
        public DateTime BookingDate { get; set; }
        public string DeliveryStatus { get; set; }
        public PackageDimensions Dimensions { get; set; }
        public TrackingDetails? Tracking { get; set; }

        public Shipment(
            string shipmentId,
            string senderName,
            string receiverName,
            string source,
            string destination,
            double weight,
            PackageDimensions dimensions)
        {
            if (weight <= 0 || weight > 50)
                throw new InvalidWeightException();

            if (string.IsNullOrWhiteSpace(destination) ||
                source.Trim().Equals(destination.Trim(), StringComparison.OrdinalIgnoreCase))
                throw new InvalidDestinationException();

            ShipmentId = shipmentId;
            SenderName = senderName;
            ReceiverName = receiverName;
            Source = source;
            Destination = destination;
            Weight = weight;
            Dimensions = dimensions;
            BookingDate = DateTime.Now;
            DeliveryStatus = "Booked";
            Tracking = new TrackingDetails($"TRK-{shipmentId}", source, "Booked", BookingDate);
        }

        public virtual decimal CalculateDeliveryCharge()
        {
            return (decimal)Weight * 50m;
        }

        public virtual void UpdateDeliveryStatus(string status)
        {
            DeliveryStatus = status;
            if (Tracking is not null)
            {
                Tracking = Tracking with
                {
                    DeliveryStatus = status,
                    UpdatedDate = DateTime.Now,
                    CurrentLocation = status == "Delivered" ? Destination : Tracking.CurrentLocation
                };
            }
        }

        public virtual void DisplayShipmentDetails()
        {
            Console.WriteLine($"Shipment ID     : {ShipmentId}");
            Console.WriteLine($"Sender Name     : {SenderName}");
            Console.WriteLine($"Receiver Name   : {ReceiverName}");
            Console.WriteLine($"Source          : {Source}");
            Console.WriteLine($"Destination     : {Destination}");
            Console.WriteLine($"Package Weight  : {Weight} kg");
            Console.WriteLine($"Booking Date    : {BookingDate:dd-MM-yyyy HH:mm}");
            Console.WriteLine($"Delivery Status : {DeliveryStatus}");
        }
    }
}
