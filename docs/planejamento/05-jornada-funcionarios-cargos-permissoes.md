# Jornada Interna, Cargos, Equipes e Permissões

## 1. Objetivo

Definir operação interna completa: cargos, responsabilidades, fluxo de trabalho, níveis de acesso e governança de equipe.

## 2. Estrutura organizacional recomendada

1. Sponsor Executivo
2. Product Owner
3. Tech Lead
4. Backend Engineer
5. DevOps/SRE
6. QA Engineer
7. Security Engineer
8. Supervisor de Atendimento
9. Agente de Atendimento
10. Analista de Qualidade de Atendimento
11. Analista de Conhecimento (KB)

## 3. Jornada dos funcionários

### Pré-operação

1. Onboarding de ferramenta e playbooks.
2. Treinamento de segurança e LGPD.
3. Treinamento de tom de voz e padrão de atendimento.
4. Validação de perfil de acesso por cargo.

### Operação diária

1. Agente recebe fila priorizada por SLA.
2. Supervisor monitora fila, carga e qualidade.
3. Analista de qualidade audita amostra de conversas.
4. Time técnico monitora latência, erro e fallback.
5. PO prioriza melhorias com base em dados.

### Pós-operação

1. Revisão de incidentes.
2. Atualização de base de conhecimento.
3. Ajuste de fluxo, prompts e regras.
4. Treinamento contínuo da equipe.

## 4. Matriz de permissões (RBAC)

### Perfis e acessos

1. Admin
- Gerencia usuários, políticas, integrações e segredos.
- Acesso total a métricas e configuração.

2. Supervisor
- Visualiza todas as filas e conversas.
- Reatribui tickets e altera prioridade.
- Acompanha SLA e produtividade.

3. Agente
- Acessa apenas conversas atribuídas ou filas permitidas.
- Responde, classifica e encerra tickets conforme política.

4. QA Atendimento
- Acesso de leitura ampla e ferramentas de auditoria.
- Não altera configuração de integração.

5. Analista KB
- Gerencia artigos e conteúdos da base de conhecimento.
- Não acessa segredos de infraestrutura.

6. Engenharia
- Acesso técnico a logs, métricas, deploy e integrações.
- Acesso a dados sensíveis somente com justificativa e trilha.

## 5. Regras de segurança por cargo

1. Menor privilégio por padrão.
2. MFA obrigatório para Admin e Engenharia.
3. Sessão com expiração curta para perfis críticos.
4. Auditoria de ações administrativas.
5. Revisão trimestral de permissões.

## 6. KPIs por área

### Atendimento

1. Tempo de primeira resposta.
2. Tempo de resolução.
3. SLA cumprido.
4. CSAT.
5. Reabertura.

### Produto e Operação

1. Taxa de resolução automática.
2. Escalada por categoria.
3. Custo por conversa.
4. Qualidade da resposta IA.

### Engenharia/SRE

1. Disponibilidade.
2. Latência p95.
3. Erro por integração.
4. Fallback rate.
5. MTTR.

## 7. Escala e dimensionamento de equipe

1. Até 1.000 conversas/mês: 1 supervisor + 2 agentes.
2. Até 10.000 conversas/mês: 1 supervisor + 6 a 8 agentes + 1 QA.
3. Acima de 10.000 conversas/mês: células por fila e turno.

## 8. Rotina de governança operacional

1. Daily de operação com supervisor e tech on-call.
2. Reunião semanal de qualidade e melhoria.
3. Reunião quinzenal de capacidade e custo.
4. Comitê mensal de segurança e compliance.
