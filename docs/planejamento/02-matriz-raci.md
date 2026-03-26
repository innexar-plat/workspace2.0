# Matriz RACI

## 1. Papéis

- Sponsor: direção executiva.
- Product Owner: responsável por escopo e priorização.
- Tech Lead: responsável técnico ponta a ponta.
- Backend Engineer: implementação de serviços e integrações.
- DevOps/SRE: infraestrutura, observabilidade e confiabilidade.
- QA Engineer: estratégia e execução de testes.
- Security Engineer: requisitos OWASP e governança de segurança.
- Operações/Atendimento: operação do Chatwoot e feedback de campo.

## 2. Legenda

- R: Responsible (executa)
- A: Accountable (aprova e responde pelo resultado)
- C: Consulted (consultado)
- I: Informed (informado)

## 3. Matriz por domínio

| Atividade | Sponsor | Product Owner | Tech Lead | Backend | DevOps/SRE | QA | Security | Operações |
|---|---|---|---|---|---|---|---|---|
| Definir escopo do MVP | I | A | C | I | I | I | I | C |
| Aprovar arquitetura | I | C | A | C | C | I | C | I |
| Configurar canal WhatsApp (API não oficial) | I | I | A | R | C | C | C | I |
| Implementar orquestração | I | C | A | R | C | C | C | I |
| Configurar gateway multi-LLM | I | I | A | R | R | C | C | I |
| Implementar fallback e circuit breaker | I | I | A | R | R | C | C | I |
| Modelagem e migrações de banco | I | I | A | R | C | C | C | I |
| Implementar RAG e indexação | I | C | A | R | C | C | C | C |
| Integrar Chatwoot | I | C | A | R | C | C | C | R |
| Integrar SuiteCRM (lead e oportunidade) | I | C | A | R | C | C | C | C |
| Definir política de segurança | I | I | C | C | C | I | A | I |
| Testes funcionais e regressão | I | I | C | C | I | A | C | C |
| Teste de carga e caos | I | I | C | C | A | R | C | I |
| Setup de observabilidade | I | I | C | I | A | C | C | I |
| Plano de backup e restore | I | I | C | I | A | C | C | I |
| Aprovação de go-live | A | C | C | I | C | C | C | C |

## 4. Governança de decisão

### Decisões de produto

- Accountable: Product Owner
- Consulted: Tech Lead e Operações

### Decisões técnicas

- Accountable: Tech Lead
- Consulted: Backend, DevOps/SRE, Security

### Decisões de segurança

- Accountable: Security Engineer
- Consulted: Tech Lead, DevOps/SRE

### Decisão final de produção

- Accountable: Sponsor
- Recomendação técnica: Tech Lead, DevOps/SRE, QA, Security

## 5. Rituais obrigatórios

1. Planejamento quinzenal de sprint.
2. Daily operacional de 15 minutos.
3. Review de sprint com evidências.
4. Retro com plano de melhoria contínua.
5. CAB técnico para mudanças críticas de produção.
