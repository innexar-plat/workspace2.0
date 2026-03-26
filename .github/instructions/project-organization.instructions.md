---
applyTo: "**"
description: "Use when: creating files, folders, modules, services, docs, scripts, tests, or any project structure changes. Enforces strict technical folder organization with clear signaling and naming."
---

# Organização Técnica Obrigatória — Pastas Individuais e Sinalizadas

## 1. Regra principal

Toda funcionalidade, domínio, integração ou componente deve ter pasta individual e claramente sinalizada por nome.

Exemplos obrigatórios:
- `modules/users`
- `modules/crm`
- `integrations/suitecrm`
- `integrations/whatsapp`
- `workflows/n8n`
- `docs/planejamento`

Proibido:
- Arquivos soltos na raiz sem necessidade técnica
- Misturar múltiplos domínios na mesma pasta
- Pastas genéricas sem contexto (`misc`, `temp`, `new`, `files`)

## 2. Estrutura por responsabilidade

Toda organização deve respeitar separação de responsabilidades.

Padrão recomendado por domínio:

```
/modules
  /[domain]
    /controllers
    /services
    /repositories
    /entities
    /dtos
```

Padrão recomendado para integrações:

```
/integrations
  /[provider]
    /client
    /mappers
    /contracts
    /workflows
```

## 3. Sinalização obrigatória

Cada pasta de domínio ou integração deve conter pelo menos um dos itens de sinalização:

1. `README.md` curto com objetivo e limites
2. `index`/arquivo de entrada explícito
3. Convenções de contrato (`contracts/` ou `*.contract.*`)

## 4. Convenções de nomenclatura

- Pastas: `kebab-case`
- Arquivos de domínio backend: `kebab-case`
- Evitar abreviações ambíguas em nomes de pasta
- Nome da pasta deve refletir exatamente o domínio ou integração

## 5. Regras para novos recursos

Ao criar qualquer novo recurso, sempre:

1. Criar pasta dedicada do recurso
2. Posicionar arquivos por camada técnica
3. Incluir sinalização mínima (README ou contrato)
4. Atualizar documentação de arquitetura/planejamento quando aplicável
5. Criar testes automatizados no mesmo ciclo de implementação
6. Incluir testes estruturais (contratos, schema, wiring e integrações críticas)
7. Incluir testes E2E quando viável para o fluxo de negócio principal
8. Garantir documentação completa e coerente com comportamento implementado

## 6. Critério de qualidade estrutural

Um PR deve ser considerado incompleto quando:

1. Não houver pasta dedicada para o novo recurso
2. Houver mistura de responsabilidades na mesma pasta
3. A estrutura não estiver sinalizada/documentada
4. Não houver testes automatizados e estruturais para o escopo alterado
5. Não houver E2E para fluxos críticos quando tecnicamente viável
6. A documentação estiver incompleta ou inconsistente com o código

## 7. Gate obrigatório para módulo/serviço

Toda criação de módulo, serviço, controller, repository, entity, dto, integração ou workflow deve seguir esta sequência obrigatória no mesmo PR:

1. Implementação
2. Testes automatizados (unitários e/ou integração)
3. Testes estruturais (contratos, schema e validação de wiring)
4. Testes E2E quando viável
5. Documentação completa e coerente (README, contrato e guia operacional quando aplicável)

## 8. Gate obrigatório entre sprints

Ao finalizar um sprint, o próximo sprint só pode começar após validação formal dos itens abaixo:

1. Testes automatizados 100% verdes no CI
2. Testes estruturais verdes (contratos, schema e wiring)
3. Testes E2E verdes para fluxos viáveis e críticos
4. Build de produção aprovado
5. Lint e typecheck sem erros e sem warnings
6. Suíte de qualidade concluída (testes, cobertura, lint, typecheck e build)
7. Suíte de segurança concluída (SAST, dependências, segredos e checks OWASP aplicáveis)
8. Documentação do sprint concluída e coerente com o código entregue

Regra de avanço:

1. Se qualquer item acima falhar, o sprint permanece aberto
2. Não é permitido iniciar implementação do próximo sprint até todos os gates estarem aprovados

## Regra de Ouro

> Organização técnica perfeita exige isolamento por responsabilidade, nomes claros e sinalização explícita em toda nova pasta.
