---
name: docker-vm-deploy
description: Use when deploying or updating a containerized service (bot, API, worker) on a Linux VM with Docker or Docker Compose, such as an Oracle Cloud ARM instance, or when a container keeps restarting, loses data on update or fails to build for arm64.
---

# Deploy com Docker numa VM

## Compose mínimo

```yaml
# compose.yaml
services:
  bot:
    build: .
    restart: unless-stopped
    env_file: .env            # fica só no servidor, nunca no git
    volumes:
      - ./data:/app/data      # tudo que precisa sobreviver ao update
    logging:
      driver: json-file
      options: { max-size: "10m", max-file: "3" }
```

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["python", "-u", "main.py"]   # -u: log aparece na hora no docker logs
```

## Atualizar

```bash
ssh usuario@host                    # Git Bash: MSYS_NO_PATHCONV=1 se passar caminho remoto
cd ~/servico && git pull
docker compose up -d --build
docker compose logs -f --tail=100
```

Antes de qualquer `down -v`, `docker volume rm` ou `system prune --volumes`:
isso **apaga dados**. Confira o que está em volume e faça cópia.

## Oracle Cloud (ARM Ampere)

- Imagem precisa ter variante `arm64`. Build no próprio servidor resolve; build local no PC x86 exige `docker buildx build --platform linux/arm64`.
- Porta aberta exige **duas** coisas: regra de entrada na Security List/NSG da VCN **e** no firewall da VM (`iptables`/`firewalld` na imagem Oracle Linux; Ubuntu da Oracle vem com regras `iptables` que bloqueiam).
- Bot de Discord não precisa de porta de entrada nenhuma: só saída.

## Diagnóstico

| Sintoma | Olhe |
|---------|------|
| container reinicia em loop | `docker compose logs --tail=50`; quase sempre variável faltando no `.env` |
| `exec format error` | imagem amd64 numa VM arm64 |
| dados somem no update | arquivo gravado fora do volume |
| disco cheio | `docker system df`; `docker image prune` (sem `--volumes`) |
| nada no log | faltou `-u` / `PYTHONUNBUFFERED=1` |

Host, usuário, chave SSH e `.env` são do dono: não invente nem versione.
