namespace HttpResponseHandler.Exceptions.Redirection;

public class TemporaryRedirectException : RedirectionException
{
    public TemporaryRedirectException(string requestUrl, string redirectUrl, string message = "Temporary redirect. HTTP method is preserved.")
        : base(307, "Temporary Redirect", requestUrl, redirectUrl, message) { }
}
