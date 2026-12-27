namespace HttpResponseHandler.Exceptions.ServerErrors;

public class InternalServerErrorException : ServerErrorException
{
    public InternalServerErrorException(string requestUrl, string message = "Unexpected server failure occurred.")
        : base(500, "Internal Server Error", requestUrl, message) { }
}

