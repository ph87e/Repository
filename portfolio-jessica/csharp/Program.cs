using System;

var message = new ContactMessage
{
    Name = "Jessica",
    Email = "jessica@example.com",
    Message = "Quero agendar uma conversa sobre fotografia de partos."
};

Console.WriteLine(FormatContactMessage(message));

static string FormatContactMessage(ContactMessage message)
{
    return $"Mensagem recebida de {message.Name} ({message.Email}): {message.Message}";
}

public class ContactMessage
{
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
}
