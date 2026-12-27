namespace CourierManagement.Exceptions
{
    public class InvalidDestinationException : Exception
    {
        public InvalidDestinationException()
            : base("Please provide a valid shipment destination.") { }

        public InvalidDestinationException(string message)
            : base(message) { }
    }
}
