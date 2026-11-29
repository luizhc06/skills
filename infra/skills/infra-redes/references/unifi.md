# UniFi

- Tudo passa pelo **Network Application** (controller): UniFi OS console (UDM, UCG, Cloud Key) ou self-hosted. Configuração feita direto no equipamento é sobrescrita no próximo provisionamento.
- Adoção de equipamento em outra rede (L3): `ssh ubnt@<ip>` (senha padrão de fábrica só em equipamento resetado) e `set-inform http://<controller>:8080/inform`; ou DHCP option 43 / DNS `unifi`.
- VLAN: crie a rede (Settings > Networks) com VLAN ID; em switch, defina o *port profile* (nativa + tagged). AP precisa de porta trunk com as VLANs dos SSIDs.
- SSID por VLAN: Wi-Fi > rede > *Network* = a VLAN. Rede de convidado: isolamento de cliente + regra bloqueando redes internas.
- Regras entre VLANs ficam no gateway UniFi (Firewall / Traffic Rules) ou no firewall externo (pfSense/FortiGate) se o UniFi só fizer camada 2.
- Backup: Settings > System > Backup (autobackup ligado). Antes de upgrade de firmware do controller, baixe um `.unf`.
- Problemas comuns: AP em "adopting" eterno (inform errado ou porta 8080 bloqueada); cliente cai entre APs (potência alta demais em 2,4 GHz, canais sobrepostos; use 1/6/11 e largura 20 MHz em 2,4).
