# GLPI

- Estrutura: **Entidades** (separa clientes/filiais) > grupos > usuários com **perfis** (Self-Service, Technician, Supervisor, Admin). Permissão vem do perfil na entidade.
- Chamados: categorias ITIL, SLA/OLA por categoria ou regra, **Regras de negócio para chamados** (atribuir técnico/grupo por categoria, origem, requerente).
- Coletor de e-mail (Configurar > Coletores): abre chamado a partir de e-mail. Notificações precisam do cron rodando.
- Cron: rode as tarefas pelo sistema, não pelo acesso web: `* * * * * php /caminho/glpi/front/cron.php` (GLPI 10) ou `php bin/console glpi:cron` conforme a versão.
- Inventário: GLPI 10 tem inventário nativo (agente **glpi-agent**); o plugin FusionInventory é legado. Agente aponta para `https://glpi/front/inventory.php`.
- Atualização: backup do banco e da pasta `files/` + `config/`, troca dos arquivos, `php bin/console db:update`. Leia a nota da versão (requisitos de PHP mudam).
- Segurança: remova `install/install.php` após instalar, troque as senhas padrão (`glpi`, `tech`, `normal`, `post-only`) e sirva com o *document root* em `public/` no GLPI 10.0.x mais novo/11.
- API REST: ligue em Configurar > Geral > API; tokens de app/usuário são com o dono.
