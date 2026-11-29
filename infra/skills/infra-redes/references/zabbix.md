# Zabbix

- Hierarquia: **host** recebe **templates**; template traz itens, triggers, gráficos e regras de descoberta (LLD). Mexa no template, não no host, quando a regra vale para vários.
- Agente: prefira **Zabbix agent 2** (`zabbix_agent2.conf`): `Server=` (passivo) e `ServerActive=` (ativo) com IP do server/proxy; `Hostname=` igual ao nome do host no frontend, senão itens ativos não chegam.
- Testar de fora: `zabbix_get -s <ip> -k agent.ping`; no host: `zabbix_agent2 -t system.cpu.load[all,avg1]`.
- SNMP: template "Network Generic Device by SNMP" ou do fabricante; interface SNMP no host com macro `{$SNMP_COMMUNITY}` (v2c) ou usuário v3. Teste com `snmpwalk -v2c -c <comunidade> <ip> 1.3.6.1.2.1.1`.
- Triggers: use macros de usuário (`{$CPU.UTIL.CRIT}`) para ajustar limites por host sem copiar template. Expressão moderna: `avg(/host/item,5m)>{$LIMITE}`.
- Alertas: Media type (e-mail, Telegram, webhook) + usuário com mídia + **Action** com condição (severidade, grupo). Sem action, trigger dispara e ninguém é avisado.
- Proxy para site remoto/filial: menos portas abertas e fila local se o link cair.
- Problema comum: item "não suportado" → veja o erro no item (Monitoring > Latest data > info); quase sempre chave errada ou permissão do agente.
- Manutenção: crie *maintenance period* antes de janela planejada para não gerar alerta falso.
