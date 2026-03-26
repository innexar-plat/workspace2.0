# Backlog Executivo por Sprint

## 1. Objetivo do backlog

Estruturar a execução do projeto em ciclos curtos com entregas mensuráveis, reduzindo risco técnico e garantindo qualidade operacional.

## 2. Premissas de planejamento

- Duração de sprint: 2 semanas.
- Time base: Tech Lead, Backend, DevOps/SRE, QA, Product Owner, Operações.
- MVP em 3 sprints (6 semanas).
- Hardening e go-live assistido em 1 sprint adicional.
- Canal WhatsApp via API não oficial (ex.: Evolution API), sem uso da API oficial.

## 3. Épicos

1. Canal WhatsApp e ingestão de mensagens.
2. Orquestração de fluxo e regras de negócio.
3. IA multi-provedor com fallback.
4. Persistência, RAG e auditoria.
5. Atendimento humano com Chatwoot.
6. Segurança, observabilidade e prontidão de produção.
7. Login, autenticação e controle de acesso (RBAC).
8. Jornada do cliente e jornada interna de operação.
9. Integração comercial com SuiteCRM.

## 4. Sprint 0 (Pré-implementação) — Planejamento e Fundamentos

### Objetivo

Aprovar arquitetura, contratos, segurança mínima e padrão de operação.

### Entregas

1. Documento de arquitetura aprovado.
2. Contratos de integração aprovados.
3. Estratégia de fallback multi-provedor aprovada.
4. Modelo de dados e retenção aprovados.
5. Checklist OWASP mínimo aprovado.
6. Jornada do cliente aprovada com SLAs por etapa.
7. Jornada interna aprovada com cargos, permissões e handoffs.
8. Gaps críticos formalizados e aprovados (LGPD, eventos, contingência, capacidade, qualidade).

### Critérios de aceite

- Todos os responsáveis validaram escopo e riscos.
- Nenhuma dependência crítica sem owner.
- Critérios de go/no-go definidos para cada sprint.
- Todos os gaps de prioridade alta aprovados para execução.

## 5. Sprint 1 — Base de Plataforma

### Objetivo

Subir infraestrutura e fluxo mínimo ponta a ponta de mensagem.

### Features

1. Receber mensagem no canal WhatsApp.
2. Normalizar payload no orquestrador.
3. Persistir histórico de mensagem no banco.
4. Responder mensagem de teste ao cliente.
5. Registrar logs estruturados básicos.
6. Login interno básico para equipe operacional.
7. RBAC inicial para perfis Admin, Supervisor e Agente.
8. Monitorar estado de sessão do canal (conectado, desconectado, QR pendente).

### Novas features recomendadas

1. Idempotência por message id.
2. Fila de retry para falhas transitórias.
3. Health checks de serviços críticos.
4. Dashboard operacional básico.
5. Auditoria básica de eventos de login.
6. Procedimento de reconexão e retomada de fila para canal não oficial.

### Definição de pronto

- Fluxo texto-to-texto funcionando de ponta a ponta.
- Evidência de logs por trace id.
- Sem perda de mensagem em teste de repetição.

## 6. Sprint 2 — IA Multi-Provedor e Regras de Escalada

### Objetivo

Adicionar camada de IA com roteamento/fallback e handoff humano.

### Features

1. Gateway de IA com provedor primário e secundário.
2. Timeout e retry por chamada.
3. Circuit breaker para provedor instável.
4. Regras de escalada para humano.
5. Criação de ticket no Chatwoot com contexto.
6. MFA para perfis críticos.
7. Refresh token com rotação.
8. Integração n8n -> SuiteCRM para criação/atualização de lead e contato.

### Novas features recomendadas

1. Classificador de intenção leve antes do LLM principal.
2. Score de confiança para auto-escalada.
3. Política por tenant para escolha de modelo.
4. Métrica de custo por conversa.
5. Escopo de permissão por fila/inbox.
6. Deduplicação por telefone e external id no SuiteCRM.

### Definição de pronto

- Falha no primário aciona fallback sem interromper atendimento.
- Escalada para humano funciona com resumo e histórico.
- Métricas de latência e tokens persistidas.

## 7. Sprint 3 — RAG, Qualidade e Segurança

### Objetivo

Elevar precisão de resposta e robustez de produção.

### Features

1. Ingestão de base de conhecimento com embeddings.
2. Recuperação semântica top-k integrada ao fluxo.
3. Guardrails de segurança de prompt e saída.
4. Rate limiting por contato e por tenant.
5. Política de mascaramento de dados sensíveis em logs.
6. Revisão de permissões e trilha de auditoria por ação sensível.
7. Conversão de lead para oportunidade no SuiteCRM com estágio inicial.

### Novas features recomendadas

1. Re-ranking semântico para respostas críticas.
2. Resumo incremental de histórico longo.
3. Quarentena de anexos suspeitos.
4. Política de retenção de dados por categoria.
5. SSO opcional para colaboradores (fase 2).
6. Sincronização de mudança de estágio comercial por evento de conversa.

### Definição de pronto

- Respostas com RAG superam baseline em testes de acurácia.
- Sem exposição de dados sensíveis em logs.
- Alertas críticos funcionando (erro, latência, fallback).

## 8. Sprint 4 — Hardening e Go-Live Assistido

### Objetivo

Validar resiliência, observabilidade e preparação operacional final.

### Features

1. Teste de carga por cenários (100/300/500 msg por min).
2. Teste de caos (queda de provedor IA e recuperação).
3. Backup e restore validados.
4. Runbook de incidentes validado.
5. Treinamento da operação no Chatwoot.

### Novas features recomendadas

1. A/B de prompts por segmento.
2. Governança de custo por budget mensal.
3. Auditoria periódica de permissões.
4. Post-mortem template com ações preventivas.

### Definição de pronto

- SLOs atingidos por 7 dias consecutivos em ambiente de produção assistida.
- Nenhum blocker de segurança aberto.
- Operação autônoma com playbooks aprovados.

## 9. Priorização por valor e risco

### Alta prioridade

1. Canal estável.
2. Fallback multi-provedor.
3. Handoff humano.
4. Persistência e auditoria.
5. Segurança mínima.
6. Login seguro e RBAC operacional.
7. Jornada formal de cliente e funcionários.
8. SuiteCRM acoplado com fluxo de lead e oportunidade.

### Média prioridade

1. RAG avançado com re-ranking.
2. Score de confiança.
3. A/B de prompt.

### Baixa prioridade

1. Recursos avançados de automação de qualidade.
2. Experimentação de modelos adicionais sem ganho comprovado.

## 10. Métricas de sucesso do backlog

1. Tempo médio de primeira resposta.
2. Taxa de resolução automática.
3. Taxa de fallback acionado.
4. Custo médio por conversa.
5. Taxa de escalada para humano.
6. CSAT/NPS pós-atendimento.
7. Taxa de sucesso de login e taxa de bloqueio por tentativa inválida.
8. Taxa de sincronização bem-sucedida com SuiteCRM.
