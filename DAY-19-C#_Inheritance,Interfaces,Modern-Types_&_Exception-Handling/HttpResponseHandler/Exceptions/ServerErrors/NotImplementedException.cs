namespace HttpResponseHandler.Exceptions.ServerErrors;

public class NotImplementedException : ServerErrorException
{
    public NotImplementedException(string requestUrl, string message = "Requested functionality is not supported by the server.")
        : base(501, "Not Implemented", requestUrl, message) { }
}
