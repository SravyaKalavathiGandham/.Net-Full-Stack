namespace HttpResponseHandler.Exceptions.ClientErrors;

public class TooManyRequestsException : ClientErrorException
{
    public TooManyRequestsException(string requestUrl, string message = "Maximum request limit exceeded. Please try again later.")
        : base(429, "Too Many Requests", requestUrl, message) { }
}
