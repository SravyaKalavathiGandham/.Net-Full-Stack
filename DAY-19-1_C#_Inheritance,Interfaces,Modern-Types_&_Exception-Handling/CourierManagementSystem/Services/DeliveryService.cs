using CourierManagement.Interfaces;
using CourierManagement.Models;

namespace CourierManagement.Services
{
    public class DeliveryService
    {
        public void ProcessTracking(ITrackable trackable)
        {
            trackable.TrackShipment();
        }

        public void ProcessDelivery(IDeliverable deliverable)
        {
            deliverable.DeliverShipment();
        }

        public void ShowInsurance(IInsurable insurable)
        {
            insurable.DisplayInsuranceDetails();
        }

        // Dynamic Type Demonstration
        public void DisplayTrackingInformation(dynamic info)
        {
            Console.WriteLine($"Value: {info} | Runtime Type: {info.GetType().Name}");

            if (info is TrackingDetails td)
            {
                Console.WriteLine($"  -> Tracking ID: {td.TrackingId}, Location: {td.CurrentLocation}, Status: {td.DeliveryStatus}");
            }
        }
    }
}
