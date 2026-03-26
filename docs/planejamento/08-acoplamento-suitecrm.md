# Acoplamento SuiteCRM

## 1. Objetivo

Definir o acoplamento do SuiteCRM ao ecossistema de atendimento para transformar eventos de conversa em dados comerciais rastreáveis.

## 2. Escopo funcional

1. Criar lead no primeiro contato qualificado.
2. Atualizar contato com dados consolidados de conversa.
3. Converter lead em oportunidade quando houver sinal de intenção comercial.
4. Atualizar estágio de oportunidade por eventos de jornada.
5. Registrar auditoria de sincronização.

## 3. Arquitetura de integração

Fluxo recomendado:

1. WhatsApp -> Evolution API -> n8n.
2. n8n aplica regras de qualificação e deduplicação.
3. n8n chama API do SuiteCRM.
4. Resultado da sync é persistido em tabela de auditoria.

## 4. Contratos de evento

Eventos mínimos:

1. lead.created
2. lead.qualified
3. opportunity.created
4. opportunity.stage_changed
5. opportunity.closed_won
6. opportunity.closed_lost

Campos mínimos:

1. external_event_id
2. tenant_id
3. phone
4. contact_name
5. contact_email
6. conversation_summary
7. qualification_score
8. event_timestamp

## 5. Regras de deduplicação

1. Chave principal: phone normalizado (E.164).
2. Chave secundária: e-mail quando disponível.
3. Chave técnica: external_event_id para idempotência de evento.

## 6. Regras técnicas obrigatórias

1. Timeout por chamada ao SuiteCRM.
2. Retry com backoff exponencial em falhas transitórias.
3. Dead-letter queue para eventos após limite de tentativas.
4. Logs com trace_id por transação.
5. Sem payload sensível em logs.

## 7. Modelo de auditoria de sincronização

Tabela sugerida: crm_sync_events

1. id
2. external_event_id
3. event_type
4. status (pending, success, failed)
5. retries
6. error_message
7. created_at
8. updated_at

## 8. Critérios de aceite

1. Taxa de sincronização bem-sucedida maior ou igual a 98% em homologação.
2. Zero duplicação em teste de repetição de webhook.
3. Reprocessamento manual e automático validado para DLQ.
4. Evidência de rastreabilidade ponta a ponta por trace_id.

## 9. Segurança

1. Credenciais do SuiteCRM em cofre/variáveis de ambiente.
2. Privilégio mínimo para usuário técnico de integração.
3. Rotação periódica de segredo.
4. Auditoria de acesso à integração.

## 10. Plano por sprint

Sprint 1:

1. Definir contrato de evento e mapeamento de campos.
2. Preparar ambiente de homologação SuiteCRM.

Sprint 2:

1. Implementar criação e atualização de lead/contato.
2. Implementar deduplicação e idempotência.

Sprint 3:

1. Implementar oportunidade e mudança de estágio.
2. Fechar observabilidade e auditoria de sync.

Sprint 4:

1. Teste de carga e falha da integração.
2. Go-live assistido com monitoramento de taxa de sync.
