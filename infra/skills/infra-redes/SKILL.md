---
name: infra-redes
description: Use when working with network and IT infrastructure such as Zabbix, Grafana, UniFi, Proxmox VE, pfSense, FortiGate, Asterisk or Issabel, GLPI or OpenVPN, including monitoring, alerts, firewall rules, VLANs, VPN tunnels, VoIP trunks, VMs, backups or helpdesk setup.
---

# Infraestrutura e redes

Leia só a referência da ferramenta em jogo:

| Ferramenta | Arquivo |
|------------|---------|
| Zabbix (monitoramento, templates, alertas) | [references/zabbix.md](references/zabbix.md) |
| Grafana (painéis, fonte Zabbix/Prometheus) | [references/grafana.md](references/grafana.md) |
| UniFi (controller, VLAN, Wi-Fi) | [references/unifi.md](references/unifi.md) |
| Proxmox VE (VM, LXC, backup) | [references/proxmox.md](references/proxmox.md) |
| pfSense (firewall, NAT, VLAN) | [references/pfsense.md](references/pfsense.md) |
| FortiGate (políticas, VPN) | [references/fortinet.md](references/fortinet.md) |
| OpenVPN (servidor, clientes) | [references/openvpn.md](references/openvpn.md) |
| Asterisk / Issabel (PABX, troncos SIP) | [references/asterisk.md](references/asterisk.md) |
| GLPI (chamados, inventário) | [references/glpi.md](references/glpi.md) |

## Regras para qualquer equipamento

1. **Ler antes de mudar.** Exporte ou copie a configuração atual (backup, `show full-configuration`, snapshot) antes de qualquer alteração.
2. **Não se trancar fora.** Mudança em firewall, VLAN de gerência, rota ou VPN pela qual você está conectado: garanta acesso alternativo (console, outra rota) ou agendamento de reversão.
3. **Uma mudança por vez**, testada, antes da próxima. Registre o que mudou e como desfazer.
4. **Senha, chave, PSK, segredo SNMP e certificado são com o dono.** Não peça, não grave, não coloque em arquivo versionado. Use marcador `<SEGREDO>`.
5. Regra de firewall nasce restrita (origem, destino e porta específicos) e com descrição. Nunca `any/any` para "testar".
6. Ação destrutiva (apagar VM, restaurar backup por cima, reset de fábrica, `wipe`) só com confirmação explícita.
