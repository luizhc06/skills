# Asterisk / Issabel

- Issabel (fork do Elastix, sobre FreePBX) gera os arquivos do Asterisk pela interface: edite pela GUI ou nos arquivos `*_custom.conf`, nunca nos gerados (são sobrescritos ao aplicar).
- Console: `asterisk -rvvv`. Comandos úteis:
  - `pjsip show endpoints` / `sip show peers` (chan_sip antigo)
  - `pjsip show registrations` (tronco registrado?)
  - `core show channels`, `dialplan show <contexto>`
  - `pjsip set logger on` / `sip set debug on` para ver o SIP
- Tronco SIP de operadora: usuário, senha, host, codecs (alaw para Brasil), DTMF (`rfc4733`), `from_user`/`from_domain` conforme a operadora pede. Senha é com o dono.
- NAT (causa nº 1 de áudio mudo ou de um lado só): defina `external_media_address`/`external_signaling_address` e `local_net` no transporte PJSIP; RTP (padrão 10000-20000/UDP) liberado e encaminhado no firewall. Desligue SIP ALG no roteador.
- Rota de saída com padrão de discagem brasileiro (`0ZXXXXXXXXX`, celular com 9 dígitos) e bloqueio de internacional se não for usado.
- Segurança: fail2ban no log do Asterisk, senha forte nos ramais, nunca porta 5060 aberta para o mundo sem filtro de IP; fraude de tarifação acontece em horas.
- Gravações e CDR ocupam disco: política de retenção.
