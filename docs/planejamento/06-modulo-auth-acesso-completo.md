# Módulo de Login, Autenticação e Controle de Acesso

## 1. Objetivo

Definir autenticação e autorização completas para colaboradores, com segurança de produção e trilha de auditoria.

## 2. Escopo funcional

1. Login por email e senha.
2. Login por SSO (opcional fase 2).
3. MFA obrigatório para perfis críticos.
4. Refresh token com rotação.
5. Recuperação de senha segura.
6. Gestão de sessões e logout global.
7. RBAC por cargo e escopo de fila.
8. Auditoria de acesso e ações sensíveis.

## 3. Fluxos de autenticação

### Login

1. Usuário envia credenciais.
2. Sistema valida credenciais e status da conta.
3. Sistema exige MFA quando aplicável.
4. Emite access token + refresh token.
5. Registra evento de login com metadados.

### Refresh de sessão

1. Cliente envia refresh token válido.
2. Sistema valida, revoga token anterior e emite novo par.
3. Sistema registra rotação e dispositivo.

### Logout

1. Logout local: invalida sessão atual.
2. Logout global: invalida todas as sessões do usuário.

### Recuperação de senha

1. Solicitação de reset com token de uso único.
2. Expiração curta (ex: 15 minutos).
3. Token invalidado após uso.
4. Notificação de segurança para usuário.

## 4. Endpoints REST recomendados

1. POST /api/v1/auth/login
2. POST /api/v1/auth/mfa/verify
3. POST /api/v1/auth/refresh
4. POST /api/v1/auth/logout
5. POST /api/v1/auth/logout-all
6. POST /api/v1/auth/forgot-password
7. POST /api/v1/auth/reset-password
8. GET /api/v1/auth/sessions
9. DELETE /api/v1/auth/sessions/:id

## 5. Política de tokens e sessão

1. Access token: 15 a 30 minutos.
2. Refresh token: 7 a 15 dias, rotação obrigatória.
3. Refresh em cookie httpOnly + secure + sameSite strict.
4. Bloqueio temporário após tentativas excessivas.
5. Invalidar sessão em troca de senha.

## 6. Regras de autorização

1. RBAC por perfil.
2. Escopo por fila/inbox para agentes.
3. Ações administrativas com dupla confirmação.
4. Dados sensíveis acessíveis somente por perfis autorizados.

## 7. Segurança OWASP aplicada

1. Hash de senha com Argon2 ou bcrypt cost >= 12.
2. Rate limit em login e reset.
3. Detecção de login anômalo por IP/dispositivo.
4. Auditoria imutável de eventos de autenticação.
5. Proteção contra enumeração de usuário.

## 8. Modelo de dados mínimo

### Tabelas

1. users
2. roles
3. permissions
4. user_roles
5. sessions
6. auth_audit_logs
7. password_reset_tokens

### Campos essenciais

1. users: id, email, password_hash, mfa_enabled, status, created_at.
2. sessions: id, user_id, refresh_token_hash, ip, user_agent, expires_at.
3. auth_audit_logs: id, user_id, event_type, ip, metadata, created_at.

## 9. Critérios de aceite

1. Login e logout funcionando com trilha de auditoria.
2. MFA aplicado a perfis definidos.
3. Bloqueio após tentativas inválidas repetidas.
4. Refresh token rotacionando corretamente.
5. Testes de segurança e regressão aprovados.

## 10. Backlog de implementação sugerido

### Sprint 1

1. Cadastro de usuários internos.
2. Login básico e sessão.
3. RBAC inicial por perfil.

### Sprint 2

1. MFA para Admin/Supervisor/Engenharia.
2. Refresh token com rotação.
3. Auditoria completa de autenticação.

### Sprint 3

1. SSO opcional.
2. Hardening de detecção anômala.
3. Revisão de permissão por escopo fino.
