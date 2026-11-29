# FortiGate (FortiOS)

- Backup antes: `execute backup config ...` ou System > Configuration > Backup. Ver configuração: `show full-configuration` dentro do contexto (`config firewall policy` + `show`).
- Políticas são avaliadas de cima para baixo por par de interfaces (srcintf/dstintf); a primeira que casar vence. Política implícita no fim nega tudo.
- Objetos de endereço e serviço (e grupos) em vez de IP direto na política. NAT de saída fica na própria política (`set nat enable`); entrada via **VIP** referenciado na política.
- CLI úteis:
  - `diagnose sniffer packet any 'host 10.0.0.5 and port 443' 4 0 l`
  - `diagnose debug flow filter addr 10.0.0.5` + `diagnose debug flow trace start 20` + `diagnose debug enable` (mostra qual política casou ou por que caiu). Sempre `diagnose debug disable` no fim.
  - `get router info routing-table all`, `get system performance status`.
- VPN IPsec site a site: wizard cria fase 1/2, rotas e políticas; do outro lado (pfSense etc.) propostas, DH, PFS e seletores precisam ser idênticos. Ver túnel: `diagnose vpn tunnel list`, `get vpn ipsec tunnel summary`.
- SSL-VPN/ZTNA: confira a versão do FortiOS; a Fortinet tem migrado recursos de SSL-VPN para IPsec/ZTNA em versões recentes.
- Firmware: siga o *upgrade path* oficial (pular versão pode corromper config). Leia avisos de vulnerabilidade (PSIRT) e mantenha atualizado.
- Gerência nunca exposta para a WAN aberta: `trusthost` no admin e acesso por VPN.
