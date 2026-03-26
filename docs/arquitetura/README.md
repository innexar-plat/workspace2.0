# Arquitetura

Documenta decisões técnicas e topologia de serviços.

## Topologia local da Etapa 2

- Entrada HTTP via Nginx (`/api`, `/n8n`, `/evolution`, `/suitecrm`)
- API de dominio em Node.js
- Event sync de CRM via modulo interno e contrato em `contracts/events`
- Automacao de workflows no n8n
- IA roteada via LiteLLM (modelo configuravel por variavel de ambiente)
- Persistencia em PostgreSQL e cache/fila leve em Redis

## Conteúdo esperado

- visão de componentes
- decisões arquiteturais (ADR)
- dependências externas
