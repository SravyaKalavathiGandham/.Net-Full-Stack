namespace CourierManagement.Exceptions
{
    public class DeliveryLimitExceededException : Exception
    {
        public DeliveryLimitExceededException()
            : base("Daily shipment booking limit exceeded.") { }

        public DeliveryLimitExceededException(string message)
            : base(message) { }
    }
}
