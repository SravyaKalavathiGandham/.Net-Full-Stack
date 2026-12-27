namespace HttpResponseHandler.Exceptions.ClientErrors;

public class BadRequestException : ClientErrorException
{
    public BadRequestException(string requestUrl, string message = "Invalid request data.")
        : base(400, "Bad Request", requestUrl, message) { }
}
