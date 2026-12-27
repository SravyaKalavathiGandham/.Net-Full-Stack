using HttpResponseHandler.Exceptions;
using HttpResponseHandler.Exceptions.ClientErrors;
using HttpResponseHandler.Exceptions.Redirection;
using HttpResponseHandler.Exceptions.ServerErrors;
using HttpResponseHandler.Models;

namespace HttpResponseHandler.Services;

public class HttpResponseService
{
    private static int _totalRequests;
    private static int _successfulResponses;
    private static int _redirectionResponses;
    private static int _clientSideErrors;
    private static int _serverSideErrors;

    private static readonly List<string> _requestHistory = new();
    private static readonly ApiResponse _cachedResponse = new(
        200, "OK", "Cached profile data.", new { User = "DemoUser", Role = "Member" }, DateTime.Now.AddMinutes(-10)
    );

    public void ProcessRequest(int statusCode, string requestUrl = "/api/resource", string method = "GET")
    {
        _totalRequests++;

        try
        {
            ApiResponse response = HandleResponse(statusCode, requestUrl, method);
            DisplayResponse(response);

            if (statusCode == 304)
            {
                _redirectionResponses++;
                _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> 304 Not Modified (Cache Reused)");
            }
            else
            {
                _successfulResponses++;
                _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> {response.StatusCode} {response.StatusName}");
            }
        }
        // Exception Filters (when)
        catch (UnauthorizedException ex) when (ex.StatusCode == 401)
        {
            _clientSideErrors++;
            LogError("CLIENT-SIDE ERROR (AUTH FILTER)", ex);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> 401 Unauthorized");
        }
        catch (TooManyRequestsException ex) when (ex.StatusCode == 429)
        {
            _clientSideErrors++;
            LogError("CLIENT-SIDE ERROR (RATE LIMIT FILTER)", ex);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> 429 Too Many Requests");
        }
        catch (ServiceUnavailableException ex) when (ex.StatusCode == 503)
        {
            _serverSideErrors++;
            LogError("SERVER-SIDE ERROR (TEMP UNAVAILABLE FILTER)", ex);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> 503 Service Unavailable");
        }
        catch (GatewayTimeoutException ex) when (ex.StatusCode == 504)
        {
            _serverSideErrors++;
            LogError("SERVER-SIDE ERROR (GATEWAY TIMEOUT FILTER)", ex);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> 504 Gateway Timeout");
        }
        // Specific Custom Exceptions
        catch (MovedPermanentlyException ex)
        {
            _redirectionResponses++;
            LogRedirect(ex, method, preservesMethod: false);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> 301 Moved Permanently");
        }
        catch (TemporaryRedirectException ex)
        {
            _redirectionResponses++;
            LogRedirect(ex, method, preservesMethod: true);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> 307 Temporary Redirect");
        }
        catch (PermanentRedirectException ex)
        {
            _redirectionResponses++;
            LogRedirect(ex, method, preservesMethod: true);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> 308 Permanent Redirect");
        }
        // Category Base Exceptions
        catch (RedirectionException ex)
        {
            _redirectionResponses++;
            LogRedirect(ex, method, preservesMethod: false);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> {ex.StatusCode} {ex.StatusName}");
        }
        catch (ClientErrorException ex)
        {
            _clientSideErrors++;
            LogError("CLIENT-SIDE ERROR", ex);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> {ex.StatusCode} {ex.StatusName}");
        }
        catch (ServerErrorException ex)
        {
            _serverSideErrors++;
            LogError("SERVER-SIDE ERROR", ex);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> {ex.StatusCode} {ex.StatusName}");
        }
        catch (HttpResponseException ex)
        {
            LogError("HTTP RESPONSE EXCEPTION", ex);
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> {ex.StatusCode} {ex.StatusName}");
        }
        catch (ArgumentOutOfRangeException ex)
        {
            Console.WriteLine($"\n[INVALID STATUS CODE] {ex.Message}");
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> Unsupported Code ({statusCode})");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"\n[UNEXPECTED ERROR] {ex.Message}");
            _requestHistory.Add($"[{DateTime.Now:HH:mm:ss}] {method} {requestUrl} -> Unexpected Exception");
        }
        finally
        {
            Console.WriteLine("\nRequest execution completed.");
            Console.WriteLine($"Execution Timestamp      : {DateTime.Now:yyyy-MM-dd HH:mm:ss}");
            Console.WriteLine($"Total Processed Requests : {_totalRequests}");
            Console.WriteLine("========================================\n");
        }
    }

    public ApiResponse HandleResponse(int statusCode, string requestUrl, string method = "GET")
    {
        try
        {
            switch (statusCode)
            {
                // 2xx Success
                case 200:
                    return new ApiResponse(200, "OK", "Request processed successfully.", new { Id = 1, Name = "Profile" }, DateTime.Now);
                case 201:
                    return new ApiResponse(201, "Created", "Resource created successfully.", new { Id = 101, Status = "New" }, DateTime.Now);
                case 202:
                    return new ApiResponse(202, "Accepted", "Request accepted for processing.", new { JobId = "JOB-42" }, DateTime.Now);
                case 204:
                    return new ApiResponse(204, "No Content", "Request succeeded with no content returned.", null, DateTime.Now);

                // 3xx Redirection
                case 301:
                case 302:
                case 303:
                case 307:
                case 308:
                    RedirectRequest(statusCode, requestUrl, method);
                    break;
                case 304:
                    Console.WriteLine("\n======================================== REDIRECTION RESPONSE");
                    Console.WriteLine($"Request URL  : {requestUrl}");
                    Console.WriteLine("Status Code  : 304");
                    Console.WriteLine("Status Name  : Not Modified");
                    Console.WriteLine("Message      : Resource unchanged. Reusing cached response.");
                    return _cachedResponse;

                // 4xx Client-Side Errors
                case 400:
                    ValidateRequest(requestUrl, isValidFormat: false, isValidFields: true);
                    break;
                case 401:
                    AuthenticateUser(requestUrl, hasValidToken: false);
                    break;
                case 403:
                    AuthorizeUser(requestUrl, isAdmin: false);
                    break;
                case 404:
                    FindResource(requestUrl, id: -1);
                    break;
                case 405:
                    throw new MethodNotAllowedException(requestUrl, $"HTTP method '{method}' is not allowed for this endpoint.");
                case 408:
                    throw new RequestTimeoutException(requestUrl);
                case 409:
                    throw new ConflictException(requestUrl, "Registration failed: email already exists.");
                case 422:
                    ValidateRequest(requestUrl, isValidFormat: true, isValidFields: false);
                    break;
                case 429:
                    throw new TooManyRequestsException(requestUrl);

                // 5xx Server-Side Errors
                case 500:
                    bool dbFailed = true;
                    if (dbFailed) throw new InternalServerErrorException(requestUrl, "Database operation unexpectedly failed.");
                    break;
                case 501:
                    throw new Exceptions.ServerErrors.NotImplementedException(requestUrl);
                case 502:
                    throw new BadGatewayException(requestUrl);
                case 503:
                    bool underMaintenance = true;
                    if (underMaintenance) throw new ServiceUnavailableException(requestUrl);
                    break;
                case 504:
                    throw new GatewayTimeoutException(requestUrl);

                default:
                    throw new ArgumentOutOfRangeException(nameof(statusCode), $"HTTP status code {statusCode} is not supported.");
            }
        }
        catch (ServerErrorException)
        {
            // Demonstrates exception rethrowing with throw;
            throw;
        }

        throw new InvalidOperationException("Unreachable code path.");
    }

    public void ValidateRequest(string requestUrl, bool isValidFormat, bool isValidFields)
    {
        if (!isValidFormat)
            throw new BadRequestException(requestUrl, "Invalid JSON request payload.");
        if (!isValidFields)
            throw new UnprocessableContentException(requestUrl, "Form format is valid, but email/password fields are invalid.");
    }

    public void AuthenticateUser(string requestUrl, bool hasValidToken)
    {
        if (!hasValidToken)
            throw new UnauthorizedException(requestUrl, "Login failed: missing or invalid authentication token.");
    }

    public void AuthorizeUser(string requestUrl, bool isAdmin)
    {
        if (!isAdmin)
            throw new ForbiddenException(requestUrl, "You do not have permission to access this resource.");
    }

    public void FindResource(string requestUrl, int id)
    {
        if (id <= 0)
            throw new NotFoundException(requestUrl, $"Resource with ID '{id}' was not found.");
    }

    public void RedirectRequest(int statusCode, string originalUrl, string method)
    {
        string newUrl = originalUrl.Replace("/v1/", "/v2/");
        if (newUrl == originalUrl) newUrl = "/api/v2/resource";

        throw statusCode switch
        {
            301 => new MovedPermanentlyException(originalUrl, newUrl),
            302 => new FoundRedirectException(originalUrl, newUrl),
            303 => new SeeOtherException(originalUrl, newUrl),
            307 => new TemporaryRedirectException(originalUrl, newUrl, $"Temporary redirect. HTTP method '{method}' is preserved."),
            308 => new PermanentRedirectException(originalUrl, newUrl, $"Permanent redirect. HTTP method '{method}' is preserved."),
            _ => new ArgumentOutOfRangeException(nameof(statusCode), "Unsupported redirection code.")
        };
    }

    public void DisplayResponse(ApiResponse response)
    {
        Console.WriteLine("\n======================================== HTTP RESPONSE");
        Console.WriteLine($"Status Code : {response.StatusCode}");
        Console.WriteLine($"Status Name : {response.StatusName}");
        Console.WriteLine($"Category    : {(response.StatusCode == 304 ? "Redirection (Cached)" : "Success")}");
        Console.WriteLine($"Message     : {response.Message}");
        Console.WriteLine($"Record Info : {response.ToString()}");
    }

    public (int TotalRequests, int SuccessfulResponses, int RedirectionResponses, int ClientSideErrors, int ServerSideErrors) GetResponseStatistics()
    {
        return (_totalRequests, _successfulResponses, _redirectionResponses, _clientSideErrors, _serverSideErrors);
    }

    public void DisplayHistory()
    {
        Console.WriteLine("\n======================================== REQUEST HISTORY");
        if (_requestHistory.Count == 0)
        {
            Console.WriteLine("No requests processed yet.");
        }
        else
        {
            foreach (var entry in _requestHistory)
                Console.WriteLine(entry);
        }
        Console.WriteLine("========================================\n");
    }

    private void LogRedirect(RedirectionException ex, string method, bool preservesMethod)
    {
        Console.WriteLine("\n======================================== REDIRECTION RESPONSE");
        Console.WriteLine($"Original URL : {ex.RequestUrl}");
        Console.WriteLine($"Redirect URL : {ex.RedirectUrl}");
        Console.WriteLine($"Status Code  : {ex.StatusCode}");
        Console.WriteLine($"Status Name  : {ex.StatusName}");
        Console.WriteLine($"HTTP Method  : {method} ({(preservesMethod ? "Preserved" : "May change to GET")})");
        Console.WriteLine($"Message      : {ex.Message}");
    }

    private void LogError(string header, HttpResponseException ex)
    {
        Console.WriteLine($"\n======================================== {header}");
        Console.WriteLine($"Request URL : {ex.RequestUrl}");
        Console.WriteLine($"Status Code : {ex.StatusCode}");
        Console.WriteLine($"Status Name : {ex.StatusName}");
        Console.WriteLine($"Exception   : {ex.GetType().Name}");
        Console.WriteLine($"Message     : {ex.Message}");
    }
}
