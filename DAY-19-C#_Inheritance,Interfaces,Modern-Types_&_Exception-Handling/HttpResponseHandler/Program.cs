using HttpResponseHandler.Services;

var service = new HttpResponseService();
bool running = true;

while (running)
{
    Console.WriteLine("======================================== HTTP RESPONSE HANDLING SYSTEM");
    Console.WriteLine("1. Simulate Successful Response (2xx)");
    Console.WriteLine("2. Simulate Redirection Response (3xx)");
    Console.WriteLine("3. Simulate Client-Side Error (4xx)");
    Console.WriteLine("4. Simulate Server-Side Error (5xx)");
    Console.WriteLine("5. Enter Custom HTTP Status Code");
    Console.WriteLine("6. Display Request History");
    Console.WriteLine("7. Display Response Statistics");
    Console.WriteLine("8. Exit");
    Console.Write("Enter your choice: ");

    string? choice = Console.ReadLine();

    switch (choice)
    {
        case "1":
            Console.WriteLine("\nAvailable 2xx Codes: 200 (OK), 201 (Created), 202 (Accepted), 204 (No Content)");
            PromptAndProcess(service, "/api/profile", "GET");
            break;

        case "2":
            Console.WriteLine("\nAvailable 3xx Codes: 301, 302, 303, 304 (Not Modified), 307 (Preserves Method), 308 (Preserves Method)");
            PromptAndProcess(service, "/api/v1/profile", "POST");
            break;

        case "3":
            Console.WriteLine("\nAvailable 4xx Codes: 400, 401, 403, 404, 405, 408, 409, 422, 429");
            PromptAndProcess(service, "/api/admin/dashboard", "GET");
            break;

        case "4":
            Console.WriteLine("\nAvailable 5xx Codes: 500, 501, 502, 503, 504");
            PromptAndProcess(service, "/api/reports", "GET");
            break;

        case "5":
            Console.Write("Enter any HTTP status code: ");
            if (int.TryParse(Console.ReadLine(), out int customCode))
                service.ProcessRequest(customCode, "/api/custom", "GET");
            else
                Console.WriteLine("Invalid number entered.\n");
            break;

        case "6":
            service.DisplayHistory();
            break;

        case "7":
            var stats = service.GetResponseStatistics();
            Console.WriteLine("\n======================================== RESPONSE STATISTICS");
            Console.WriteLine($"Total Requests        : {stats.TotalRequests}");
            Console.WriteLine($"Successful Responses  : {stats.SuccessfulResponses}");
            Console.WriteLine($"Redirection Responses : {stats.RedirectionResponses}");
            Console.WriteLine($"Client-Side Errors    : {stats.ClientSideErrors}");
            Console.WriteLine($"Server-Side Errors    : {stats.ServerSideErrors}");
            Console.WriteLine("========================================\n");
            break;

        case "8":
            running = false;
            Console.WriteLine("Exiting HTTP Response Handling System. Goodbye!");
            break;

        default:
            Console.WriteLine("Invalid choice. Please select 1–8.\n");
            break;
    }
}

static void PromptAndProcess(HttpResponseService service, string url, string method)
{
    Console.Write("Enter status code: ");
    if (int.TryParse(Console.ReadLine(), out int code))
        service.ProcessRequest(code, url, method);
    else
        Console.WriteLine("Invalid status code.\n");
}
