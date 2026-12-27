namespace HttpResponseHandler.Exceptions.ClientErrors;

public class UnprocessableContentException : ClientErrorException
{
    public UnprocessableContentException(string requestUrl, string message = "Valid request format, but field values are invalid.")
        : base(422, "Unprocessable Content", requestUrl, message) { }
}
