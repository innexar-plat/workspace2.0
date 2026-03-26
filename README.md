# Workspace IA WhatsApp

Projeto inicializado com arquitetura modular, integrações separadas e organização técnica por responsabilidade.

## Etapa 2 - Integracao Open Source

Servicos previstos no ambiente local:

- API Node (`apps/api`)
- PostgreSQL
- Redis
- LiteLLM
- n8n
- Evolution API
- SuiteCRM
- Nginx (reverse proxy)
- Chatwoot (perfil opcional)

### Subida rapida

1. Criar arquivo `.env` a partir de `.env.example` na raiz do projeto.
2. Subir stack base:
	- `docker compose --env-file .env -f infra/docker/docker-compose.yml up -d`
3. Subir Chatwoot quando necessario:
	- `docker compose --env-file .env -f infra/docker/docker-compose.yml --profile chatwoot up -d chatwoot`

## Estrutura principal

- `modules/` domínios de negócio
- `integrations/` conectores externos
- `workflows/` automações n8n
- `infra/` infraestrutura e banco
- `apps/` aplicações executáveis
- `contracts/` contratos de eventos
- `docs/` documentação técnica e operacional

## Diretrizes

- Pastas individuais e sinalizadas para cada recurso
- Separação por camada técnica
- Integrações desacopladas por provider
