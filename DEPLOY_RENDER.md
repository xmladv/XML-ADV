IMPLANTAÇÃO NO RENDER — CENTRAL JURÍDICA

O que foi preparado:
- render.yaml (Blueprint) para criar serviço web e PostgreSQL.
- Aplicação Next.js com autenticação inicial.
- Prisma schema e migração por deploy.
- Seed do primeiro administrador.

Importante: o Blueprint é uma configuração inicial. Não cria a infraestrutura até ser importado e aprovado na conta Render. O nome do serviço determina o subdomínio inicial; confira o AUTH_URL se alterar o nome.

PASSOS
1. Conecte o plugin/app Render ao ChatGPT ou entre em https://dashboard.render.com/.
2. Crie um repositório Git privado e envie o conteúdo deste projeto.
3. No Render, escolha New > Blueprint e conecte o repositório.
4. Revise região e plano/custos; o arquivo usa região Ohio como padrão inicial e um plano pago básico para banco e web service.
5. Ao criar o serviço, preencha ADMIN_NAME, ADMIN_EMAIL e ADMIN_PASSWORD como variáveis secretas no Render. Use senha forte exclusiva com 14+ caracteres. Nunca envie a senha neste chat.
6. Confirme que DATABASE_URL foi ligado ao PostgreSQL e que AUTH_SECRET foi gerado.
7. Faça o primeiro deploy e verifique logs e health check.
8. Após o deploy, teste o login com o administrador inicial. Não cadastre processos sigilosos até concluir revisão de segurança.

LIMITES
- Nenhum recurso Render foi criado ainda; é necessário conectar/autenticar a conta e aprovar a criação dos serviços.
- O código é MVP técnico, não está pronto para produção jurídica: ainda requer rate limiting, MFA, recuperação de senha, testes de autorização por carteira, política de backup/restore, auditoria append-only, monitoramento e revisão LGPD/segurança.
- Não usar dados reais ou sigilosos até a homologação.
