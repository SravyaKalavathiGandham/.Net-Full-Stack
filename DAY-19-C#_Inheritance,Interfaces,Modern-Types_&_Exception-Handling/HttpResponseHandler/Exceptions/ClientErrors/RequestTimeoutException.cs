namespace HttpResponseHandler.Exceptions.ClientErrors;

public class RequestTimeoutException : ClientErrorException
{
    public RequestTimeoutException(string requestUrl, string message = "Request was not received within the allowed time.")
        : base(408, "Request Timeout", requestUrl, message) { }
}
