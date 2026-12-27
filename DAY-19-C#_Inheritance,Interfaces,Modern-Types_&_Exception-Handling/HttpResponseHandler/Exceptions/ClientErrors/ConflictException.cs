namespace HttpResponseHandler.Exceptions.ClientErrors;

public class ConflictException : ClientErrorException
{
    public ConflictException(string requestUrl, string message = "Resource already exists.")
        : base(409, "Conflict", requestUrl, message) { }
}
