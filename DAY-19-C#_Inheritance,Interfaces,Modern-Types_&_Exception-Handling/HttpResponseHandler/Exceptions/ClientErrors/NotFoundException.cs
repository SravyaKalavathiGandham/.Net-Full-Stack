namespace HttpResponseHandler.Exceptions.ClientErrors;

public class NotFoundException : ClientErrorException
{
    public NotFoundException(string requestUrl, string message = "The requested resource does not exist.")
        : base(404, "Not Found", requestUrl, message) { }
}
