# Gap Closure Funcional e Operacional

## 1. Objetivo

Formalizar os gaps remanescentes do planejamento com owner, prioridade, prazo alvo e critérios de aceite para evitar início de implementação com lacunas críticas.

## 2. Gaps identificados

| ID | Gap | Prioridade | Owner sugerido | Sprint alvo |
|---|---|---|---|---|
| GAP-01 | Gestão de consentimento LGPD (opt-in, opt-out, retenção) | Alta | Product Owner + Security | Sprint 0 |
| GAP-02 | Catálogo padronizado de eventos do sistema | Alta | Tech Lead | Sprint 0 |
| GAP-03 | Contingência para indisponibilidade do provider WhatsApp | Alta | DevOps/SRE | Sprint 1 |
| GAP-04 | Estratégia de migração de dados e seed da base de conhecimento | Média | Backend + Analista KB | Sprint 1 |
| GAP-05 | Capacity planning por horário e escala por fila | Alta | Supervisor + DevOps/SRE | Sprint 1 |
| GAP-06 | Versionamento de prompts e aprovação de mudanças | Média | Product Owner + Tech Lead | Sprint 2 |
| GAP-07 | Rubrica de qualidade mínima para respostas IA/humano | Alta | QA Atendimento + Product Owner | Sprint 1 |
| GAP-08 | Resiliência operacional do canal WhatsApp não oficial (sessão, QR, bloqueio) | Alta | DevOps/SRE + Operações | Sprint 1 |
| GAP-09 | Integração comercial com SuiteCRM (lead, oportunidade, deduplicação) | Alta | Tech Lead + Backend | Sprint 2 |

## 3. Detalhamento por gap

### GAP-01: Consentimento LGPD

Escopo:

1. Estado de consentimento por contato.
2. Registro de data, canal e finalidade do consentimento.
3. Fluxo de opt-out com aplicação imediata.
4. Retenção e expurgo por categoria de dado.

Critérios de aceite:

1. Todo contato possui status de consentimento auditável.
2. Opt-out bloqueia campanhas e automações não essenciais.
3. Política de retenção aplicada automaticamente.

### GAP-02: Catálogo de eventos

Escopo:

1. Nome padrão de eventos (snake_case).
2. Versionamento de schema de evento.
3. Campos obrigatórios (event_id, trace_id, tenant_id, timestamp).
4. Classe de sensibilidade do payload.

Critérios de aceite:

1. Eventos críticos padronizados e documentados.
2. Observabilidade e auditoria usam o mesmo vocabulário.
3. Contratos de evento validados em CI.

### GAP-03: Contingência provider WhatsApp

Escopo:

1. Modo degradado com fila de pendências.
2. Retries com janela exponencial.
3. Notificação operacional automática.
4. Procedimento de retomada e reconciliação.
5. Procedimento de fallback de instância em caso de indisponibilidade prolongada.

Critérios de aceite:

1. Queda simulada sem perda definitiva de mensagens.
2. Reconciliação pós-incidente comprovada em teste.
3. Runbook operacional publicado.

### GAP-08: Resiliência do canal não oficial

Escopo:

1. Monitor de estado de sessão (connected, disconnected, qrcode, reconnecting).
2. Runbook para reautenticação e troca controlada de sessão.
3. Política de mitigação para bloqueio/ban de número.
4. Estratégia de continuidade com número reserva e comunicação interna.

Critérios de aceite:

1. Detecção de desconexão em menos de 60 segundos.
2. Retomada operacional documentada e testada em homologação.
3. Sem perda de mensagens pendentes após reconexão.

### GAP-04: Migração e seed de dados

Escopo:

1. Pipeline de migração incremental com validação.
2. Seed inicial de knowledge base por categoria.
3. Checklist de qualidade de dados.
4. Plano de rollback de migração.

Critérios de aceite:

1. Migração executa sem inconsistências de chave.
2. Base inicial indexada e consultável via RAG.
3. Rollback testado em homologação.

### GAP-05: Capacity planning

Escopo:

1. Projeção de volume por hora e por fila.
2. Definição de dimensionamento de agentes por turno.
3. Limites de throughput por serviço.
4. Política de escala em picos.

Critérios de aceite:

1. Plano de capacidade validado com carga sintética.
2. Escala operacional por fila definida.
3. SLOs sustentados no pico esperado.

### GAP-06: Versionamento de prompts

Escopo:

1. Repositório versionado de prompts.
2. Processo de revisão e aprovação.
3. Estratégia de rollout/rollback por versão.
4. Métricas de impacto por alteração.

Critérios de aceite:

1. Toda mudança de prompt tem histórico, autor e motivo.
2. Rollback executável em minutos.
3. Regressão de qualidade detectável por métrica.

### GAP-07: Rubrica de qualidade

Escopo:

1. Critérios objetivos de resposta (clareza, precisão, ação, tom).
2. Nota mínima para aprovação.
3. Auditoria por amostragem semanal.
4. Plano de correção para desvios.

Critérios de aceite:

1. Rubrica aprovada por Produto, QA e Operações.
2. Auditoria periódica com relatório.
3. Ações corretivas rastreáveis por ticket.

### GAP-09: Integração SuiteCRM

Escopo:

1. Contrato de integração n8n -> SuiteCRM para lead e contato.
2. Deduplicação por telefone e identificador externo.
3. Conversão de lead para oportunidade por evento qualificado.
4. Tabela de auditoria de sincronização com status.

Critérios de aceite:

1. Taxa de sucesso de sincronização maior ou igual a 98% em homologação.
2. Nenhum lead duplicado em testes de repetição de webhook.
3. Reprocessamento de falhas com DLQ validado.

## 4. Dependências

1. Aprovação de política jurídica e LGPD.
2. Definição final de stack de observabilidade.
3. Disponibilidade de ambiente de homologação para teste de caos.

## 5. Gate de conclusão de gaps

Todos os gaps de prioridade alta devem estar com status "aprovado" antes do início da implementação do MVP.
