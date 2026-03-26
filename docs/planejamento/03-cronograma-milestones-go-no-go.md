# Cronograma, Milestones e Gates Go/No-Go

## 1. Linha do tempo executiva

- Sprint 0: Semana 1 e 2
- Sprint 1: Semana 3 e 4
- Sprint 2: Semana 5 e 6
- Sprint 3: Semana 7 e 8
- Sprint 4: Semana 9 e 10

## 2. Milestones

### M1 — Arquitetura e Planejamento aprovados (fim da Sprint 0)

Entregáveis:

1. Arquitetura consolidada.
2. Contratos de integração.
3. Matriz de riscos e mitigação.
4. Matriz RACI aprovada.
5. Jornada de cliente e jornada interna aprovadas.
6. Gap closure de prioridade alta aprovado.

Gate Go:

- Escopo MVP aprovado por produto e técnico.
- Dependências críticas mapeadas com owner.
- Gaps críticos sem pendências bloqueantes.

Gate No-Go:

- Contratos indefinidos.
- Riscos sem plano de mitigação.
- Gaps de prioridade alta sem owner ou sem critério de aceite.

### M2 — Fluxo base operacional (fim da Sprint 1)

Entregáveis:

1. Mensagem recebida e respondida ponta a ponta.
2. Persistência de histórico ativa.
3. Logs estruturados e trace id.
4. Login básico e RBAC inicial funcionando.
5. Monitoramento de sessão do canal não oficial ativo.

Gate Go:

- Taxa de sucesso ponta a ponta acima de 95% em homologação.
- Sem perda de eventos em testes de repetição.
- Perfis operacionais com acesso restrito por papel.

Gate No-Go:

- Falhas de consistência em persistência.
- Duplicidade não controlada de mensagens.

### M3 — IA multi-provedor e escalada humana (fim da Sprint 2)

Entregáveis:

1. Fallback primário-secundário-terciário operacional.
2. Escalada para Chatwoot com contexto.
3. Métricas de latência e custo por chamada.
4. MFA para perfis críticos e rotação de refresh token.
5. Integração SuiteCRM com criação e atualização de lead operacional.

Gate Go:

- Queda do provedor primário sem interrupção do serviço.
- Escalada com contexto em 100% dos casos de teste críticos.
- Sincronização com SuiteCRM acima de 98% em homologação.

Gate No-Go:

- Fallback não determinístico.
- Escalada sem histórico útil.
- Perda de eventos comerciais ou duplicação sem controle.

### M4 — RAG e segurança reforçada (fim da Sprint 3)

Entregáveis:

1. Busca semântica integrada ao fluxo.
2. Rate limiting e guardrails ativos.
3. Alertas críticos configurados.

Gate Go:

- Ganho de precisão em benchmark interno.
- Zero vazamento de dado sensível em logs de teste.

Gate No-Go:

- Regressão de qualidade de resposta.
- Falhas críticas de segurança em aberto.

### M5 — Hardening e Go-Live assistido (fim da Sprint 4)

Entregáveis:

1. Testes de carga e caos aprovados.
2. Backup e restore validados.
3. Runbooks e operação treinada.

Gate Go:

- SLO de latência e erro dentro da meta por 7 dias.
- Aprovação conjunta Tech Lead, QA, Security, DevOps e Sponsor.

Gate No-Go:

- Incidentes P1 sem resolução raiz.
- Restore não validado dentro do RTO.

## 3. SLO e metas de aceite por fase

1. Disponibilidade mensal: 99,9%.
2. Latência p95 de resposta automática: até 8 segundos.
3. Taxa de erro de resposta: menor que 2%.
4. Taxa de fallback: monitorada e estável por baseline.
5. Custo por conversa: dentro do orçamento definido.

## 4. Dependências externas e plano de contingência

### Dependências

1. Provedor de WhatsApp não oficial.
2. Provedores de IA.
3. DNS/TLS.
4. Infra de nuvem.
5. Ambiente SuiteCRM com API habilitada.

### Contingência

1. Fallback de provedor de IA.
2. Modo degradado com respostas seguras padrão.
3. Escalada automática para humano em falha sistêmica.
4. Comunicação de incidente com modelo padronizado.
5. Runbook de reconexão de sessão/QR e retomada de mensagens pendentes.

## 5. Cerimônia de Go/No-Go (obrigatória)

Participantes:

- Sponsor
- Product Owner
- Tech Lead
- DevOps/SRE
- QA
- Security
- Operações

Checklist mínimo:

1. Evidências de testes anexadas.
2. Dashboards e alertas ativos.
3. Backups e restore testados.
4. Plano de rollback documentado.
5. Aprovação formal registrada em ata.
