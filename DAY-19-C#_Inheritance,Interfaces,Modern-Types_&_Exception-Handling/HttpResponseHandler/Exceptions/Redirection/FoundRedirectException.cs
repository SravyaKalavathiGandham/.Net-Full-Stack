namespace HttpResponseHandler.Exceptions.Redirection;

public class FoundRedirectException : RedirectionException
{
    public FoundRedirectException(string requestUrl, string redirectUrl, string message = "Resource temporarily found at a different location.")
        : base(302, "Found", requestUrl, redirectUrl, message) { }
}
