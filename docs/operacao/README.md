# Operação

Documenta runbooks, procedimentos de incidente e checklists de produção.

## Runbook Etapa 2 - Integracao da Stack

1. Copiar variaveis:
	- `copy .env.example .env`
2. Ajustar segredos obrigatorios no arquivo `.env`.
3. Clonar bases open source (opcional para auditoria/customizacao local):
	- `powershell -ExecutionPolicy Bypass -File infra/scripts/clone-open-source.ps1`
4. Validar sintaxe do compose:
	- `docker compose --env-file .env -f infra/docker/docker-compose.yml config`
5. Subir stack base:
	- `docker compose --env-file .env -f infra/docker/docker-compose.yml up -d`
6. Verificar servicos:
	- `docker compose --env-file .env -f infra/docker/docker-compose.yml ps`
7. Verificar endpoint da API:
	- `GET http://localhost/health`
8. Executar gate de testes da API:
	- `cd apps/api && npm run test:unit && npm run test:integration && npm run test:structural && npm run test:e2e`

## Runbook local - webhook conversations

1. Instalar dependências em `apps/api`: `npm install`
2. Subir API local: `npm run dev`
3. Validar healthcheck: `GET /health`
4. Enviar payload válido para `POST /api/v1/conversations/webhook`
5. Validar testes do gate da feature:
	- `npm run test:unit`
	- `npm run test:integration`
	- `npm run test:structural`
	- `npm run test:e2e`

## Conteúdo esperado

- runbook de contingência
- checklists de go-live
- procedimentos de backup/restore
