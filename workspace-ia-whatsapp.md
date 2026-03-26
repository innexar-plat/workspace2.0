# Workspace IA + WhatsApp Final — Arquitetura Multi-Provedor para Produção (Sem API Oficial)

> Guia revisado para produção com múltiplos provedores de IA, failover automático e governança de custo/latência, considerando canal WhatsApp via API não oficial.

---

## Índice

1. Objetivos da versão final
2. Arquitetura recomendada
3. Estratégia multi-provedor (roteamento + fallback)
4. Stack recomendada
5. Fluxo completo de conversa
6. Setup de infraestrutura (Docker Compose unificado)
7. Configuração do orquestrador IA (n8n + LLM Gateway)
8. Banco de dados (schema revisado)
9. RAG com pgvector (revisado)
10. Segurança e conformidade
11. Observabilidade e SRE
12. Variáveis de ambiente (.env.example)
13. Custos e política de otimização
14. Roadmap de implementação
15. Configuração do LLM Gateway (exemplo prático)
16. API interna do gateway (contrato REST)
17. Backup, Disaster Recovery e continuidade
18. Testes e checklist de go-live
19. Sugestões de melhorias (fase 2)
20. Acoplamento com SuiteCRM

---

## 1. Objetivos da versão final

Esta versão resolve os principais gargalos do modelo "um provedor só":

- Alta disponibilidade: queda de um provedor não interrompe atendimento.
- Controle de custo: roteamento por complexidade, latência e preço.
- Melhor qualidade: escolha dinâmica de modelo por tipo de tarefa.
- Governança: logs, métricas e tracing centralizados.

Premissa mandatória deste documento:

- O canal WhatsApp será operado via API não oficial (ex.: Evolution API), sem uso da API oficial da Meta.
- O projeto deve contemplar riscos adicionais de sessão/dispositivo, bloqueio de conta, instabilidade do canal e contingência operacional.
- A plataforma segue estratégia Open-First para componentes de infraestrutura e operação.
- Modelos de agentes/LLMs não precisam ser open source; a escolha prioriza qualidade, SLA e custo total.

---

## 2. Arquitetura recomendada

```text
[Cliente no WhatsApp]
        |
        v
[Evolution API (não oficial)]
        | webhook
        v
[n8n Orchestrator]
        |
        +--> [LLM Gateway / Router]
        |         |
        |         +--> [Anthropic Claude]
        |         +--> [OpenAI GPT]
        |         +--> [Cloudflare AI (Workers AI ou AI Gateway)]
        |         +--> [Outros (OpenRouter, Azure OpenAI, etc.)]
        |
        +--> [RAG Service + PostgreSQL/pgvector]
        +--> [Chatwoot (handoff humano)]
        +--> [SuiteCRM (contas, contatos, leads, oportunidades)]
        +--> [Redis (sessao/rate limit/locks)]
        +--> [Observabilidade (logs, métricas, tracing)]
```

### Decisão arquitetural

- n8n continua como orquestrador de fluxo.
- Um LLM Gateway centraliza autenticação, roteamento e fallback.
- Chatwoot fica exclusivo para handoff humano e operação do time.
- SuiteCRM centraliza relacionamento comercial (lead, conta, oportunidade e funil).

---

## 3. Estratégia multi-provedor (roteamento + fallback)

### 3.1 Política de roteamento por tipo de tarefa

- Intenção simples (FAQ curto, status pedido): modelo low-cost/rápido.
- Intenção média (resposta contextual com histórico): modelo balanceado.
- Intenção crítica (conflito, reclamação grave, risco legal): modelo premium.

### 3.2 Ordem de fallback recomendada

1. Primário: Claude Sonnet
2. Secundário: GPT-4o mini ou GPT-4.1 mini
3. Terciário: Cloudflare AI (modelo compatível com SLA desejado)
4. Quaternário: OpenRouter com allowlist de modelos

### 3.3 Regras de fallback

- Timeout por chamada: 8s a 12s
- Máximo de tentativas: 2 por provedor
- Circuit breaker: abrir após N falhas consecutivas
- Retry com backoff exponencial e jitter
- Idempotency key por mensagem para evitar resposta duplicada

### 3.4 Contrato interno do Gateway

Resposta padronizada para qualquer provedor:

```json
{
  "provider": "anthropic",
  "model": "claude-sonnet-4-20250514",
  "latencyMs": 1240,
  "inputTokens": 842,
  "outputTokens": 163,
  "finishReason": "stop",
  "text": "...",
  "traceId": "9f0bb9c1-5f91-4f5e-8f13-8f7f0f7cfd6b"
}
```

---

## 4. Stack recomendada

| Camada | Ferramenta principal | Alternativas | Observação |
|---|---|---|---|
| WhatsApp | Evolution API (não oficial) | outros conectores não oficiais compatíveis | Maior flexibilidade, com risco operacional/regulatório maior |
| Orquestração | n8n | Temporal, Make | n8n acelera time-to-market |
| Gateway LLM | LiteLLM Proxy | OpenRouter direto, custom API | Centraliza múltiplos provedores |
| LLM primário | Claude Sonnet | GPT-4.1 / Gemini | Qualidade em atendimento |
| LLM secundário | OpenAI | Claude Haiku, outros | Custo/latência |
| Camada Cloudflare | AI Gateway / Workers AI | sem camada | Rate limit + analytics |
| Painel humano | Chatwoot | Zendesk, Intercom | Open source |
| CRM | SuiteCRM | EspoCRM, Twenty CRM | Funil comercial e histórico de relacionamento |
| Banco | PostgreSQL 15+ | MySQL | Use pgvector para RAG |
| Cache | Redis 7+ | KeyDB | Sessão, lock e rate limit |
| Infra | Docker Compose | Kubernetes | Compose para v1/v2 |

---

## 5. Fluxo completo de conversa

1. Cliente envia mensagem no WhatsApp.
2. Evolution API envia webhook para n8n.
3. n8n normaliza payload e valida campos obrigatórios.
4. n8n busca contexto recente no PostgreSQL (query parametrizada).
5. n8n consulta RAG para recuperar trechos relevantes.
6. n8n chama o LLM Gateway com policy de roteamento.
7. Gateway decide provedor/modelo e aplica fallback se necessário.
8. Se resposta incluir sinal de escalada, n8n cria ticket no Chatwoot.
9. n8n sincroniza lead/contato/oportunidade no SuiteCRM conforme regras de negócio.
10. Caso contrário, n8n envia resposta ao cliente via Evolution.
11. n8n persiste eventos, métricas de latência/tokens e auditoria.

---

## 6. Setup de infraestrutura (Docker Compose unificado)

```yaml
version: "3.9"

services:
  evolution-api:
    image: atendai/evolution-api:latest
    restart: always
    ports:
      - "8080:8080"
    env_file:
      - ./evolution/.env
    volumes:
      - evolution_data:/evolution/instances
    networks:
      - workspace_net

  n8n:
    image: n8nio/n8n:latest
    restart: always
    ports:
      - "5678:5678"
    env_file:
      - ./n8n/.env
    volumes:
      - n8n_data:/home/node/.n8n
    depends_on:
      - postgres
      - redis
      - llm-gateway
    networks:
      - workspace_net

  llm-gateway:
    image: ghcr.io/berriai/litellm:main-latest
    restart: always
    command: ["--config", "/app/config.yaml", "--port", "4000"]
    ports:
      - "4000:4000"
    volumes:
      - ./llm-gateway/config.yaml:/app/config.yaml:ro
    env_file:
      - ./llm-gateway/.env
    networks:
      - workspace_net

  chatwoot-rails:
    image: chatwoot/chatwoot:latest
    restart: always
    command: bundle exec rails s -p 3000 -b 0.0.0.0
    ports:
      - "3000:3000"
    env_file:
      - ./chatwoot/.env
    depends_on:
      - postgres
      - redis
    networks:
      - workspace_net

  chatwoot-sidekiq:
    image: chatwoot/chatwoot:latest
    restart: always
    command: bundle exec sidekiq -C config/sidekiq.yml
    env_file:
      - ./chatwoot/.env
    depends_on:
      - postgres
      - redis
    networks:
      - workspace_net

  postgres:
    image: postgres:15-alpine
    restart: always
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./postgres/init:/docker-entrypoint-initdb.d
    networks:
      - workspace_net

  redis:
    image: redis:7-alpine
    restart: always
    command: ["redis-server", "--appendonly", "yes"]
    volumes:
      - redis_data:/data
    networks:
      - workspace_net

  nginx:
    image: nginx:alpine
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
      - ./certbot/conf:/etc/letsencrypt
      - ./certbot/www:/var/www/certbot
    depends_on:
      - n8n
      - evolution-api
      - chatwoot-rails
      - llm-gateway
    networks:
      - workspace_net

volumes:
  evolution_data:
  n8n_data:
  postgres_data:
  redis_data:

networks:
  workspace_net:
    driver: bridge
```

### Nginx (trecho obrigatório para ACME)

```nginx
server {
  listen 80;
  server_name api.seu-dominio.com n8n.seu-dominio.com chat.seu-dominio.com llm.seu-dominio.com;

  location /.well-known/acme-challenge/ {
    root /var/www/certbot;
  }

  location / {
    return 301 https://$host$request_uri;
  }
}
```

---

## 7. Configuração do orquestrador IA (n8n + LLM Gateway)

### 7.1 Query segura (sem SQL injection)

Use parâmetros, nunca interpolação direta.

```sql
SELECT role, content
FROM conversations
WHERE contact_id = $1
ORDER BY created_at DESC
LIMIT 10;
```

### 7.2 Exemplo de payload para o Gateway

```json
{
  "task": "customer_support",
  "priority": "normal",
  "locale": "pt-BR",
  "tenantId": "acme",
  "messages": [
    { "role": "system", "content": "Você é assistente de atendimento." },
    { "role": "user", "content": "Quero falar com financeiro." }
  ],
  "policy": {
    "maxLatencyMs": 12000,
    "maxRetries": 2,
    "fallbackProviders": ["anthropic", "openai", "cloudflare"]
  }
}
```

### 7.3 Regras de escalada para humano

Escalar quando:

- Cliente pedir atendente explicitamente
- Tema sensível: jurídico, financeiro complexo, segurança
- Sentimento muito negativo com recorrência
- Falha de resposta do LLM após fallback completo

Mensagem padrão ao cliente:

```text
Entendi. Vou te conectar ao nosso time humano agora.
Compartilho o contexto para agilizar seu atendimento.
```

---

## 8. Banco de dados (schema revisado)

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(200),
  email VARCHAR(200),
  tags TEXT[] DEFAULT '{}',
  custom_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID NOT NULL REFERENCES contacts(id),
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  provider VARCHAR(50),
  model VARCHAR(100),
  latency_ms INT,
  input_tokens INT,
  output_tokens INT,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_conversations_contact_created
  ON conversations(contact_id, created_at DESC);

CREATE TABLE tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID NOT NULL REFERENCES contacts(id),
  status VARCHAR(30) NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
  priority VARCHAR(20) NOT NULL DEFAULT 'normal'
    CHECK (priority IN ('low', 'normal', 'high', 'critical')),
  escalation_reason TEXT,
  assigned_to VARCHAR(100),
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE knowledge_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source VARCHAR(255) NOT NULL,
  title VARCHAR(255),
  content TEXT NOT NULL,
  embedding vector(1536),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_knowledge_chunks_embedding
  ON knowledge_chunks USING ivfflat (embedding vector_cosine_ops);
```

---

## 9. RAG com pgvector (revisado)

### Pipeline recomendado

1. Ingestão de documentos
2. Chunking (300-800 tokens por chunk)
3. Geração de embeddings em provedor dedicado
4. Busca semântica top-k
5. Re-ranking opcional
6. Prompt final com contexto e guardrails

### Boas práticas

- Versionar documentos e embeddings.
- Reindexar quando trocar modelo de embedding.
- Não enviar dados sensíveis para embedding sem mascaramento.
- Definir score mínimo de similaridade para evitar alucinação contextual.

---

## 10. Segurança e conformidade

- TLS obrigatório fim a fim.
- Tokens em segredo de ambiente, nunca hardcoded.
- Rate limiting por IP e por contato.
- Assinatura/verificação de webhook de entrada.
- Mascarar dados sensíveis em logs.
- Princípio do menor privilégio para banco, Redis e APIs.
- Auditoria de acesso para tickets sensíveis.
- Monitorar estado de sessão/dispositivo do canal WhatsApp e reconexão automática.
- Manter plano formal de contingência para bloqueio ou instabilidade de provedor não oficial.

Checklist mínimo:

- Input validado e sanitizado
- Queries parametrizadas
- Timeouts e retries configurados
- Segredos fora do repositório
- CORS restritivo em produção

---

## 11. Observabilidade e SRE

Métricas mínimas por provedor/modelo:

- p50/p95/p99 de latência
- taxa de erro
- fallback rate
- tokens por conversa
- custo por conversa
- taxa de escalada para humano

Alertas essenciais:

- erro > 5% por 5 min
- p95 > 8s por 10 min
- fallback rate acima do baseline
- fila de escalados acima de limite operacional

---

## 12. Variáveis de ambiente (.env.example)

```bash
# Core
NODE_ENV=production
TZ=America/Sao_Paulo

# PostgreSQL
POSTGRES_PASSWORD=change_me
DATABASE_URL=postgresql://postgres:change_me@postgres:5432/workspace

# Redis
REDIS_URL=redis://redis:6379/0

# Evolution API
EVOLUTION_API_KEY=change_me
EVOLUTION_BASE_URL=https://api.seu-dominio.com

# n8n
N8N_ENCRYPTION_KEY=change_me_32_chars
N8N_BASIC_AUTH_USER=admin
N8N_BASIC_AUTH_PASSWORD=change_me

# LLM Gateway
LLM_GATEWAY_URL=http://llm-gateway:4000
LLM_DEFAULT_MODEL=claude-sonnet-4-20250514

# Provedores de IA
ANTHROPIC_API_KEY=change_me
OPENAI_API_KEY=change_me
OPENROUTER_API_KEY=change_me
CLOUDFLARE_ACCOUNT_ID=change_me
CLOUDFLARE_API_TOKEN=change_me
CLOUDFLARE_AI_GATEWAY_BASE_URL=https://gateway.ai.cloudflare.com/v1/<account>/<gateway>

# Chatwoot
CHATWOOT_API_BASE_URL=http://chatwoot-rails:3000
CHATWOOT_API_TOKEN=change_me

# SuiteCRM
SUITECRM_BASE_URL=https://crm.seu-dominio.com
SUITECRM_CLIENT_ID=change_me
SUITECRM_CLIENT_SECRET=change_me
SUITECRM_USERNAME=change_me
SUITECRM_PASSWORD=change_me

# Storage
MINIO_ROOT_USER=change_me
MINIO_ROOT_PASSWORD=change_me
```

---

## 13. Custos e política de otimização

### Estratégia recomendada

- 70% do tráfego em modelos econômicos
- 25% em modelos balanceados
- 5% em modelos premium para casos críticos

### Regras de economia

- Limitar contexto por janela deslizante.
- Resumo de histórico a cada N mensagens.
- Cache de respostas para FAQ frequente.
- Bloquear chamadas duplicadas por idempotency key.

---

## 14. Roadmap de implementação

### Semana 1

- Subir stack base: Evolution, n8n, Postgres, Redis
- Configurar LLM Gateway com 2 provedores
- Validar fluxo ponta a ponta com WhatsApp sandbox
- Configurar rotina de health-check de sessão WhatsApp (conectado/desconectado/QR pendente)

### Semana 2

- Ativar fallback e circuit breaker
- Implementar RAG com pgvector
- Registrar métricas de custo/latência por provedor
- Integrar SuiteCRM para criar/atualizar lead e contato por evento de conversa

### Semana 3

- Integrar Chatwoot para handoff
- Integrar SuiteCRM para estágio de oportunidade e tarefas comerciais
- Configurar alertas e dashboards
- Hardening de segurança e revisão OWASP

### Semana 4

- Teste de carga e caos (simular indisponibilidade de provedor)
- Ajuste de policy de roteamento
- Go-live com monitoramento intensivo

---

## 15. Configuração do LLM Gateway (exemplo prático)

Exemplo de `llm-gateway/config.yaml` com fallback e roteamento por tarefa:

```yaml
model_list:
  - model_name: support-premium
    litellm_params:
      model: anthropic/claude-sonnet-4-20250514
      api_key: os.environ/ANTHROPIC_API_KEY

  - model_name: support-balanced
    litellm_params:
      model: openai/gpt-4o-mini
      api_key: os.environ/OPENAI_API_KEY

  - model_name: support-economy
    litellm_params:
      model: openrouter/meta-llama/llama-3.1-70b-instruct
      api_key: os.environ/OPENROUTER_API_KEY

router_settings:
  routing_strategy: simple-shuffle
  num_retries: 2
  timeout: 12
  retry_after: 1

general_settings:
  master_key: os.environ/LITELLM_MASTER_KEY
  store_model_in_db: true
```

Regras sugeridas no n8n para selecionar `model_name`:

- `support-economy`: FAQ, status de pedido, perguntas objetivas.
- `support-balanced`: contexto moderado e follow-ups.
- `support-premium`: escalada semântica, conflito, risco jurídico.

---

## 16. API interna do gateway (contrato REST)

### Endpoint

`POST /api/v1/ai/reply`

### Request

```json
{
  "tenantId": "acme",
  "channel": "whatsapp",
  "contactId": "4c4fe4a3-b2ef-4e3a-b7a5-2f7db5a7b961",
  "task": "customer_support",
  "modelProfile": "support-balanced",
  "messages": [
    { "role": "system", "content": "Você é assistente de atendimento." },
    { "role": "user", "content": "Qual o prazo de entrega?" }
  ],
  "policy": {
    "maxLatencyMs": 12000,
    "maxRetries": 2,
    "allowFallback": true
  }
}
```

### Response 200

```json
{
  "data": {
    "provider": "openai",
    "model": "gpt-4o-mini",
    "text": "Nosso prazo para Sao Paulo e de 3 a 5 dias uteis.",
    "latencyMs": 1012,
    "inputTokens": 520,
    "outputTokens": 74,
    "traceId": "2fd8403f-2cb2-4d44-8e27-bf7f95f5f4c4"
  }
}
```

### Response de erro

```json
{
  "statusCode": 503,
  "error": "Service Unavailable",
  "message": "all providers failed",
  "details": [
    { "provider": "anthropic", "message": "timeout" },
    { "provider": "openai", "message": "rate limited" }
  ]
}
```

---

## 17. Backup, Disaster Recovery e continuidade

Política mínima recomendada:

- RPO: ate 15 minutos para banco de dados.
- RTO: ate 60 minutos para restauracao completa.
- Backup full diario + incremental a cada 15 minutos (WAL shipping).
- Backup criptografado em bucket externo (S3/R2).
- Teste de restauracao quinzenal documentado.

Itens para continuidade:

- Plano de contingencia para indisponibilidade de WhatsApp provider.
- Provedor LLM de emergencia preconfigurado.
- Runbook de incidentes com passos de rollback.

---

## 18. Testes e checklist de go-live

### Testes obrigatorios

- Teste de carga: 100, 300 e 500 mensagens/min.
- Teste de caos: derrubar provedor primario e validar fallback.
- Teste de seguranca: webhook signature, rate limiting e segredo rotacionado.
- Teste de regressao de prompt: intencoes criticas e escalada correta.
- Teste de continuidade do canal não oficial: queda de sessão, reautenticação e retomada de fila.

### Checklist de go-live

- DNS e TLS validados para todos os subdominios.
- Alertas em producao (latencia, erro, fallback, fila humana).
- Dashboards com custo por provedor e por tenant.
- Backups automatizados e restauracao validada.
- Time de atendimento treinado em Chatwoot + playbook de escalada.

---

## 19. Sugestões de melhorias (fase 2)

1. Adicionar classificador de intencao dedicado (modelo menor) antes do LLM principal para reduzir custo.
2. Implantar memoria de longo prazo por cliente com resumo incremental versionado.
3. Criar score de risco de escalada com sinais de sentimento, historico e SLA pendente.
4. Implementar A/B testing de prompts e politicas de roteamento por tenant.
5. Integrar antifraude simples para links suspeitos e anexos maliciosos.
6. Criar camada de governanca LGPD com mascaramento e retention policy por tipo de dado.

---

## 20. Acoplamento com SuiteCRM

Objetivo do acoplamento:

- Transformar eventos de conversa em dados comerciais estruturados.
- Permitir visão única entre atendimento (Chatwoot) e vendas (SuiteCRM).

Eventos recomendados de integração:

1. `lead.created`: cria lead no SuiteCRM no primeiro contato qualificado.
2. `lead.qualified`: converte lead para oportunidade.
3. `deal.stage_changed`: atualiza estágio de oportunidade a partir de intenção detectada.
4. `deal.won` e `deal.lost`: sincroniza desfecho para analytics.

Campos mínimos sincronizados:

1. Telefone (chave de deduplicação principal).
2. Nome e e-mail.
3. Origem: `whatsapp_non_official`.
4. Último resumo de conversa.
5. Score de qualificação e próximo passo sugerido.

Regras técnicas obrigatórias:

1. Idempotência por `external_event_id`.
2. Retry com backoff exponencial para falhas temporárias do SuiteCRM.
3. Dead-letter queue para eventos que excederem tentativas.
4. Auditoria de sync com status (`pending`, `success`, `failed`).

---

## Referências oficiais

- Evolution API: https://doc.evolution-api.com
- n8n: https://docs.n8n.io
- LiteLLM: https://docs.litellm.ai
- Anthropic: https://docs.anthropic.com
- OpenAI: https://platform.openai.com/docs
- Cloudflare AI Gateway: https://developers.cloudflare.com/ai-gateway
- Cloudflare Workers AI: https://developers.cloudflare.com/workers-ai
- Chatwoot: https://www.chatwoot.com/docs
- pgvector: https://github.com/pgvector/pgvector

---

Documento final revisado em 2026 com foco em producao, resiliencia e operacao multi-provedor.