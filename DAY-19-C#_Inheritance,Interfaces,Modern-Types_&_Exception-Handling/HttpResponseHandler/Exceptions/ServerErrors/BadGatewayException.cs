namespace HttpResponseHandler.Exceptions.ServerErrors;

public class BadGatewayException : ServerErrorException
{
    public BadGatewayException(string requestUrl, string message = "Invalid response received from an upstream server.")
        : base(502, "Bad Gateway", requestUrl, message) { }
}
