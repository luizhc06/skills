---
name: cachyos-niri
description: Use when configuring or troubleshooting a CachyOS or Arch Linux desktop running the niri Wayland compositor and the Noctalia shell, including pacman or paru packages, kernels, NVIDIA drivers, keybinds, outputs, autostart, screen sharing or config.kdl errors.
---

# CachyOS + niri + Noctalia

CachyOS é Arch com kernels e pacotes otimizados. niri é um compositor Wayland
de colunas que rolam. Noctalia é um shell (barra, painéis, notificações,
lançador) feito em Quickshell para rodar sobre o niri.

## Pacotes

```bash
sudo pacman -Syu                 # sempre atualização completa; nunca -Sy pacote sozinho
paru -S <pacote>                 # AUR (paru vem no CachyOS)
pacman -Qi <pacote>              # instalado? versão?
pacman -Ql <pacote> | grep bin   # que arquivos instalou
sudo cachyos-rate-mirrors        # espelhos lentos
```

- Kernel: `linux-cachyos` (padrão) e variantes (`-lts`, `-bore`...). Sempre tenha um segundo kernel instalado para boot de emergência; instale os `-headers` junto se usar DKMS.
- Driver de vídeo: `sudo chwd -a` detecta e instala; NVIDIA no Wayland precisa de `nvidia_drm.modeset=1` (o CachyOS já configura) e pacote `nvidia-open` ou `nvidia` conforme a placa.
- Btrfs + snapper (se instalado assim): snapshot antes de atualização grande, restauração pelo menu do boot.

## niri

- Config: `~/.config/niri/config.kdl` (formato KDL). Recarrega sozinho ao salvar; erro de sintaxe mantém a config anterior e mostra aviso.
- Valide sempre: `niri validate` antes de sair do editor.
- Inspeção e controle: `niri msg outputs`, `niri msg windows`, `niri msg focused-window`, `niri msg action <ação>`.
- Log: `journalctl --user -u niri -b` (sessão via systemd) ou a saída do terminal que iniciou.

```kdl
spawn-at-startup "qs" "-c" "noctalia-shell"   // Noctalia v4; na v5 veja a tabela abaixo

output "DP-1" {
    mode "2560x1440@165"
    scale 1
}

binds {
    Mod+Return { spawn "alacritty"; }
    Mod+Space { spawn "qs" "-c" "noctalia-shell" "ipc" "call" "launcher" "toggle"; }
    Mod+Q { close-window; }
    Mod+Shift+E { quit; }
}

window-rule {
    match app-id="^org.gnome.Calculator$"
    open-floating true
}
```

Nome de saída: pegue em `niri msg outputs`. Ação e chave de config mudam entre
versões: confira a wiki do niri da versão instalada (`niri --version`).

## Noctalia

O comando muda conforme a versão. Descubra qual está instalada antes de criar atalho:

| Versão | Abrir o lançador | Listar comandos |
|--------|------------------|-----------------|
| v4 / legado (Quickshell) | `qs -c noctalia-shell ipc call launcher toggle` | `qs -c noctalia-shell ipc show` |
| v5 | `noctalia msg panel-toggle launcher` | ver https://docs.noctalia.dev/v5/ipc/ |

- Em pacote que instala o binário `noctalia-shell`, ele substitui `qs -c noctalia-shell` (`noctalia-shell ipc call launcher toggle`).
- Se o shell sumir: rode o comando do `spawn-at-startup` num terminal para ver o erro.

## Problemas comuns

| Sintoma | Causa provável | Correção |
|---------|----------------|----------|
| Compartilhar tela não funciona | portal errado | `xdg-desktop-portal-gnome` (exigido para screencast) + `xdg-desktop-portal-gtk`; se o `-wlr` também estiver instalado sem `niri-portals.conf`, um atrapalha o outro |
| App X11 não abre | niri não tem Xwayland embutido | `xwayland-satellite` (niri 25.08+ integra automaticamente se instalado) |
| Atalho não responde | erro no config.kdl | `niri validate` |
| Tela preta após update da NVIDIA | módulo não reconstruído | boot no outro kernel, reinstale `-headers` e driver |
| Discord/Electron borrado | rodando via X11 | `--ozone-platform-hint=auto` |

Antes de mudar boot, kernel ou driver: confirme que existe outro kernel no menu
de boot e diga ao dono como voltar.
