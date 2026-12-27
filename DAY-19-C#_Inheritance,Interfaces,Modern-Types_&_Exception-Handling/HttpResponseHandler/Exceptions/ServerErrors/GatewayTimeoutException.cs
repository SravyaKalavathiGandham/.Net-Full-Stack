namespace HttpResponseHandler.Exceptions.ServerErrors;

public class GatewayTimeoutException : ServerErrorException
{
    public GatewayTimeoutException(string requestUrl, string message = "Upstream server failed to respond within the time limit.")
        : base(504, "Gateway Timeout", requestUrl, message) { }
}
