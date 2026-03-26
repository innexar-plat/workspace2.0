# Planejamento do Projeto IA + WhatsApp

Este diretório consolida os documentos de planejamento executivo e técnico para iniciar o projeto com segurança, governança e critérios objetivos de aprovação.

Premissa operacional do projeto:

- O canal WhatsApp será operado via API não oficial (sem Cloud API oficial da Meta).
- Todas as decisões de arquitetura, risco, contingência e operação devem considerar essa restrição.
- Componentes de plataforma seguem Open-First; modelos de agentes/LLMs podem ser proprietários.

## Documentos

1. [Backlog Executivo por Sprint](./01-backlog-executivo-por-sprint.md)
2. [Matriz RACI](./02-matriz-raci.md)
3. [Cronograma, Milestones e Gates Go/No-Go](./03-cronograma-milestones-go-no-go.md)
4. [Jornada do Cliente End-to-End](./04-jornada-cliente-end-to-end.md)
5. [Jornada Interna, Cargos e Permissões](./05-jornada-funcionarios-cargos-permissoes.md)
6. [Módulo de Login e Controle de Acesso](./06-modulo-auth-acesso-completo.md)
7. [Gap Closure Funcional e Operacional](./07-gap-closure-funcional-operacional.md)
8. [Acoplamento SuiteCRM](./08-acoplamento-suitecrm.md)

## Como usar

- Primeiro: validar escopo e prioridades no backlog.
- Segundo: confirmar papéis e responsabilidades no RACI.
- Terceiro: aprovar gates de qualidade no cronograma.

## Critério para início do desenvolvimento

O desenvolvimento só inicia após aprovação dos oito documentos em reunião de kick-off técnico, operacional e de segurança.
