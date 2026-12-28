# Central de Monitoramento Jurídico — Web MVP

Arquitetura aprovada: aplicação web própria na nuvem + PostgreSQL.

## O que este pacote implementa como base de código
- Login individual por e-mail e senha com Auth.js (Credentials) e hash bcrypt.
- Sessão JWT com duração de 8 horas.
- Papéis ADMIN, ADVOGADO, ASSISTENTE e CONSULTA.
- Rotas protegidas para painel e administração.
- Painel administrativo inicial.
- Modelos PostgreSQL para usuários, processos e trilha de auditoria.
- Script para criar o primeiro administrador.

## O que NÃO está pronto/ativo
Este é um starter de implementação, não um serviço já hospedado. Nenhuma nuvem, banco de produção, domínio, e-mail transacional ou conta foi provisionada. Auditoria automática em todas as alterações de processos, recuperação de senha, MFA, bloqueio progressivo/rate limiting, CRUD completo, sincronização, notificações e conectores DataJud/MNI/PJe ainda precisam ser implementados e testados antes de produção.

## Requisitos
- Node.js 20+
- PostgreSQL 15+
- npm

## Rodar localmente
1. Copie `.env.example` para `.env` e altere os segredos.
2. Inicie PostgreSQL: `docker compose up -d`.
3. Instale dependências: `npm install`.
4. Gere cliente: `npm run db:generate`.
5. Crie/aplique migração: `npx prisma migrate dev --name init`.
6. Crie administrador: `npm run db:seed`.
7. Inicie: `npm run dev`.
8. Abra `http://localhost:3000/login`.

A senha inicial deve ter pelo menos 14 caracteres. Nunca use a senha de exemplo em produção.

## Deploy na nuvem
Escolher provedor de aplicação e PostgreSQL gerenciado. Configurar `DATABASE_URL`, `AUTH_SECRET`, `AUTH_URL`, `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` como variáveis secretas do provedor. Executar `npm run db:deploy` no deploy. Habilitar TLS, backups, monitoramento, firewall/rede privada e política de retenção.

## Segurança antes de produção
- Adicionar rate limiting por IP/conta, MFA e recuperação de senha por e-mail.
- Preferir SSO corporativo se o escritório já tiver provedor de identidade.
- Implementar autorização por registro/carteira em todas as consultas (não apenas esconder links).
- Criar auditoria append-only no servidor e registrar IP, user-agent, usuário, antes/depois.
- Testes de autorização, sessão, CSRF, brute force, recuperação e restauração de backup.
- LGPD: política de acesso, finalidade, retenção, resposta a incidentes e contratos com operadores.
- Não inserir dados reais/sigilosos até revisão de segurança e homologação.

## Modelo inicial
`User`, `LegalCase` e `AuditLog` estão definidos em `prisma/schema.prisma`.
