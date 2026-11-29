# OpenVPN

- PKI com **easy-rsa**: `easyrsa init-pki`, `build-ca`, `build-server-full server nopass`, `build-client-full cliente1`, `gen-crl`. A CA e as chaves ficam fora de repositório; quem guarda é o dono.
- Servidor mínimo (`server.conf`):
  ```
  port 1194
  proto udp
  dev tun
  topology subnet
  server 10.8.0.0 255.255.255.0
  ca ca.crt
  cert server.crt
  key server.key
  dh none                # com ECDH; senão gere dh.pem
  tls-crypt tc.key       # openvpn --genkey secret tc.key
  data-ciphers AES-256-GCM:AES-128-GCM:CHACHA20-POLY1305
  push "route 192.168.10.0 255.255.255.0"
  crl-verify crl.pem
  keepalive 10 60
  persist-key
  persist-tun
  user nobody
  group nogroup
  ```
- Rota de volta: a rede interna precisa saber chegar em `10.8.0.0/24` (rota no roteador apontando para o servidor VPN) ou NAT/masquerade no servidor. Sem isso, o cliente conecta e "não pinga nada".
- IP forwarding: `net.ipv4.ip_forward=1`.
- Revogar cliente: `easyrsa revoke cliente1 && easyrsa gen-crl` e recarregar o servidor.
- Perfil `.ovpn` inline (`<ca>`, `<cert>`, `<key>`, `<tls-crypt>`) facilita distribuir; é credencial, entregue por canal seguro.
- Log: `journalctl -u openvpn-server@server -f`; `verb 3` no conf.
