# GLPI

- Estrutura: **Entidades** (separa clientes/filiais) > grupos > usuários com **perfis** (Self-Service, Technician, Supervisor, Admin). Permissão vem do perfil na entidade.
- Chamados: categorias ITIL, SLA/OLA por categoria ou regra, **Regras de negócio para chamados** (atribuir técnico/grupo por categoria, origem, requerente).
- Coletor de e-mail (Configurar > Coletores): abre chamado a partir de e-mail. Notificações precisam do cron rodando.
- Cron: rode as tarefas pelo sistema, não pelo acesso web: `* * * * * php /caminho/glpi/front/cron.php`, como o usuário do servidor web (`www-data`). Use o mesmo PHP da web (`php8.2` etc.); PHP diferente na CLI dá erro tipo `undefined function mysqli_report()`.
- Inventário: GLPI 10 tem inventário nativo (agente **glpi-agent**); o plugin FusionInventory é legado. Agente aponta para `https://glpi/front/inventory.php`.
- Atualização: backup do banco e da pasta `files/` + `config/`, troca dos arquivos, `php bin/console db:update`. Leia a nota da versão (requisitos de PHP mudam).
- Segurança: remova `install/install.php` após instalar, troque as senhas padrão (`glpi`, `tech`, `normal`, `post-only`) e nas versões recentes aponte o *DocumentRoot* para a pasta `public/` (o cron continua chamando `front/cron.php` da pasta de instalação).
- API REST: ligue em Configurar > Geral > API; tokens de app/usuário são com o dono.
