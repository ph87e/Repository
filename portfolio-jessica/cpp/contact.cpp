#include <iostream>
#include <string>

struct ContactMessage {
    std::string name;
    std::string email;
    std::string message;
};

std::string formatContactMessage(const ContactMessage& msg) {
    return "Mensagem recebida de " + msg.name + " (" + msg.email + "): " + msg.message;
}

int main() {
    ContactMessage msg{"Jessica", "jessica@example.com", "Quero agendar uma conversa."};
    std::cout << formatContactMessage(msg) << std::endl;
    return 0;
}
