namespace HttpResponseHandler.Exceptions.ClientErrors;

public class MethodNotAllowedException : ClientErrorException
{
    public MethodNotAllowedException(string requestUrl, string message = "Unsupported HTTP request method.")
        : base(405, "Method Not Allowed", requestUrl, message) { }
}
