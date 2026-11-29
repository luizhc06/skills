# Proxmox VE

- CLI: `qm` (VM KVM), `pct` (container LXC), `pvesm` (storage), `pvecm` (cluster), `vzdump` (backup).
  - `qm list`, `qm config <id>`, `qm start|shutdown|stop <id>`, `pct enter <id>`.
- Snapshot antes de mudança: `qm snapshot <id> antes-de-x` (precisa storage com suporte: LVM-thin, ZFS, Ceph, qcow2). Snapshot não é backup.
- Backup: datacenter > Backup (agendamento com `vzdump`), modo *snapshot* para não parar a VM, e retenção definida. Melhor ainda: Proxmox Backup Server (deduplicação, verificação). Teste restore de vez em quando.
- VM Linux: instalar `qemu-guest-agent` e ligar "QEMU Guest Agent" nas opções (desligamento limpo e IP na interface). Disco `VirtIO SCSI single` + `discard` em SSD/thin.
- Windows: drivers VirtIO pela ISO `virtio-win`.
- Rede: bridge `vmbr0` em `/etc/network/interfaces`; VLAN-aware na bridge e tag na NIC da VM. Mudança de rede: `ifreload -a` (sem reboot), mas com acesso de console garantido.
- Repositório sem assinatura: troque o `enterprise` pelo `pve-no-subscription` em `/etc/apt/sources.list.d/`; atualize com `apt update && apt full-upgrade` (nunca `apt upgrade` sozinho).
- Cluster: quorum precisa de maioria; com 2 nós, use QDevice. Nunca remova nó sem `pvecm delnode` seguindo a doc.
