namespace HttpResponseHandler.Exceptions.ClientErrors;

public class UnauthorizedException : ClientErrorException
{
    public UnauthorizedException(string requestUrl, string message = "Missing or invalid authentication token.")
        : base(401, "Unauthorized", requestUrl, message) { }
}
