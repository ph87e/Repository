<?php
function formatContactMessage(string $name, string $email, string $message): array {
    return [
        'name' => $name,
        'email' => $email,
        'message' => $message,
        'summary' => "Mensagem recebida de {$name} ({$email})"
    ];
}

if (PHP_SAPI === 'cli') {
    $payload = [
        'name' => 'Jessica',
        'email' => 'jessica@example.com',
        'message' => 'Quero agendar uma conversa sobre fotografia de partos.'
    ];

    $result = formatContactMessage($payload['name'], $payload['email'], $payload['message']);
    echo json_encode($result, JSON_UNESCAPED_UNICODE) . PHP_EOL;
}
?>
