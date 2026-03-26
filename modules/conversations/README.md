# Module Conversations

Responsável por ingestão, persistência e histórico de conversas.

## Fluxo implementado (Sprint 1)

- Endpoint: `POST /api/v1/conversations/webhook`
- Entrada: payload validado por DTO (`tenantId`, `contact`, `message`)
- Saída: persistência de conversa + criação de evento para sincronização CRM
- Resposta de sucesso: `201 Created`
- Resposta de validação: `400 Bad Request` com `details`

## Camadas

- `controllers`
- `services`
- `repositories`
- `entities`
- `dtos`
