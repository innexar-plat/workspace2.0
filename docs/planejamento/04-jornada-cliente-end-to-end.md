# Jornada do Cliente End-to-End

## 1. Objetivo

Definir toda a jornada do cliente, do primeiro contato ao pós-atendimento, com pontos de decisão, SLAs e métricas por etapa.

## 2. Perfis de cliente

1. Novo lead: não conhece a empresa, busca informação inicial.
2. Cliente ativo: tem relacionamento e histórico.
3. Cliente crítico: reclamação, urgência ou risco de churn.
4. Cliente inativo: sem contato recente, potencial reativação.

## 3. Etapas da jornada

### Etapa 1: Descoberta e primeiro contato

- Entrada: mensagem inicial no WhatsApp.
- Objetivo do cliente: obter resposta rápida.
- Resposta esperada do sistema: confirmação de recebimento em até 5 segundos.
- Riscos: mensagem ignorada, linguagem inadequada, sessão desconectada no provedor não oficial.
- Métricas: first response time, taxa de abandono inicial.

### Etapa 2: Qualificação de intenção

- Entrada: primeira mensagem e contexto do número.
- Objetivo do cliente: ser entendido sem repetir informação.
- Resposta esperada do sistema: classificação correta da intenção.
- Riscos: classificação errada, roteamento incorreto.
- Métricas: acurácia de intenção, taxa de reclassificação.

### Etapa 3: Resolução automática por IA

- Entrada: intenção + contexto + base de conhecimento.
- Objetivo do cliente: solução objetiva e confiável.
- Resposta esperada do sistema: resposta clara, curta e acionável.
- Riscos: alucinação, tom inadequado, resposta incompleta.
- Métricas: taxa de resolução automática, retrabalho por conversa.

### Etapa 4: Escalada para humano

- Entrada: falha de confiança, pedido explícito ou sensibilidade.
- Objetivo do cliente: falar com pessoa com contexto preservado.
- Resposta esperada do sistema: transferência sem repetir histórico.
- Riscos: perda de contexto, fila lenta.
- Métricas: tempo de handoff, SLA da primeira resposta humana.

### Etapa 5: Resolução humana

- Entrada: ticket com resumo e histórico.
- Objetivo do cliente: solução definitiva.
- Resposta esperada do sistema: agente com ferramentas para resolver.
- Riscos: falta de autonomia operacional, respostas divergentes.
- Métricas: tempo médio de resolução, reabertura de casos.

### Etapa 6: Encerramento e satisfação

- Entrada: problema resolvido.
- Objetivo do cliente: confirmar conclusão sem atrito.
- Resposta esperada do sistema: confirmação e pesquisa curta de satisfação.
- Riscos: encerramento prematuro.
- Métricas: CSAT, NPS, taxa de resposta de pesquisa.

### Etapa 7: Retenção e reativação

- Entrada: cliente sem interação por período definido.
- Objetivo do cliente: comunicação útil, não invasiva.
- Resposta esperada do sistema: follow-up com contexto e valor.
- Riscos: spam, opt-out elevado.
- Métricas: taxa de reativação, opt-out rate.

## 4. Estados da conversa

1. received
2. triaged
3. auto_resolving
4. waiting_customer
5. escalated_human
6. resolved
7. closed
8. reopened

## 5. SLAs recomendados

1. Confirmação inicial: até 5 segundos.
2. Resposta automática: p95 até 8 segundos.
3. Handoff para humano: até 60 segundos.
4. Primeira resposta humana: até 5 minutos (fila normal).
5. Resolução final: de acordo com severidade e categoria.

## 6. Regras de negócio críticas

1. Sempre preservar contexto em escalada.
2. Nunca inventar informação sem base confiável.
3. Escalar imediatamente temas legais, financeiros sensíveis ou segurança.
4. Registrar trilha completa de decisões automáticas e humanas.

## 7. Métricas estratégicas da jornada

1. FRT: First Response Time.
2. ART: Average Resolution Time.
3. Auto Resolution Rate.
4. Human Escalation Rate.
5. Reopen Rate.
6. CSAT e NPS.
7. Custo médio por conversa.

## 8. Melhorias contínuas por etapa

1. Ajustar prompts por tipo de intenção.
2. Curar base de conhecimento por falhas recorrentes.
3. Treinar equipe com base em tickets críticos.
4. Otimizar roteamento por score de confiança.
