# pfSense

- Regras de firewall são avaliadas **na interface por onde o pacote entra**, de cima para baixo, primeira que casar vence. Regra de LAN para internet fica na aba LAN.
- Backup antes de mexer: Diagnostics > Backup & Restore (XML). Também guarda histórico em Diagnostics > Configuration History.
- VLAN: Interfaces > Assignments > VLANs (pai + tag), depois atribua, habilite, IP estático e DHCP. Nova interface nasce **sem regra**: tudo bloqueado até criar.
- NAT: Port Forward cria regra associada automaticamente; Outbound em *Hybrid* quando precisar de exceção sem perder o automático.
- Aliases para IPs/portas/redes: regra legível e mudança em um lugar só.
- Multi-WAN: Gateway Groups (tier) + regra com gateway definido; monitore com IP externo confiável.
- VPN: OpenVPN (assistente + pacote *openvpn-client-export*) ou WireGuard (pacote). IPsec para site a site com FortiGate e afins: fase 1 e 2 precisam bater dos dois lados (criptografia, DH, lifetime, redes).
- Diagnóstico: Status > System Logs > Firewall (ligue log na regra), Diagnostics > Packet Capture, `pfctl -sr` no shell para ver regras carregadas.
- Trancou-se fora: use o console (teclado e monitor ou serial) e a opção 3 do menu (reset da senha do webGUI) ou a 15 (restaurar uma configuração recente). A opção 4 é reset de fábrica e apaga tudo. Nunca libere a WAN inteira para recuperar acesso.
