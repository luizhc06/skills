---
name: discord-py-bot
description: Use when building, debugging or extending a Discord bot in Python with discord.py 2.x, including slash commands, cogs, intents, rate limits, long LLM replies, or calling an OpenAI-compatible model API such as NVIDIA NIM from the bot.
---

# Bot de Discord com discord.py

## Esqueleto

```python
import os, discord
from discord.ext import commands

intents = discord.Intents.default()
intents.message_content = True  # só se ler texto de mensagem; ligar também no Developer Portal

class Bot(commands.Bot):
    async def setup_hook(self):
        for cog in ("cogs.chat", "cogs.util"):
            await self.load_extension(cog)
        await self.tree.sync()  # global demora; para testar use guild=discord.Object(id=...)

bot = Bot(command_prefix="!", intents=intents)
bot.run(os.environ["DISCORD_TOKEN"])  # token vem do ambiente, nunca do código
```

```python
# cogs/util.py
from discord import app_commands, Interaction
from discord.ext import commands

class Util(commands.Cog):
    @app_commands.command(description="Responde com a latência")
    async def ping(self, itx: Interaction):
        await itx.response.send_message(f"{itx.client.latency * 1000:.0f} ms", ephemeral=True)

async def setup(bot):
    await bot.add_cog(Util(bot))
```

## Regras

- **Responder em até 3 s** ou a interação expira. Trabalho lento (LLM, HTTP): `await itx.response.defer(thinking=True)` e depois `itx.followup.send(...)`.
- **Nada bloqueante no loop**: `requests`, `time.sleep`, SDK síncrono travam o bot inteiro. Use `aiohttp`/`httpx.AsyncClient`, `asyncio.sleep`, ou `asyncio.to_thread(...)`.
- **Limite de 2000 caracteres** por mensagem: quebre a resposta em pedaços (de preferência em quebra de linha, sem cortar bloco de código).
- `tree.sync()` só no `setup_hook` ou por comando de dono; sincronizar a cada boot em muitos servidores dá rate limit.
- Token, chave de API e IDs de dono vêm de variável de ambiente (`.env` fora do git). Credencial quem coloca é o dono.

## Modelo de linguagem (NVIDIA NIM ou outra API compatível com OpenAI)

```python
from openai import AsyncOpenAI
llm = AsyncOpenAI(base_url="https://integrate.api.nvidia.com/v1", api_key=os.environ["NVIDIA_API_KEY"])

resp = await llm.chat.completions.create(
    model=os.environ.get("MODELO", "meta/llama-3.3-70b-instruct"),
    messages=[{"role": "system", "content": persona}, *historico, {"role": "user", "content": texto}],
    max_tokens=800, timeout=60,
)
```

- Cliente **async**; trate `RateLimitError`/timeout com resposta amigável e retry curto.
- Histórico por canal com limite (últimas N mensagens ou tokens), senão o custo cresce sem parar.
- Modelo de raciocínio pode devolver `<think>...</think>`: remova antes de enviar.
- Confira o nome do modelo no catálogo da API; ele muda.

## Erros comuns

| Sintoma | Causa |
|---------|-------|
| "Esta interação falhou" | passou de 3 s sem `defer` |
| `message.content` vazio | falta intent `message_content` (código e portal) |
| comando novo não aparece | `tree.sync` global ainda propagando; sincronize na guild de teste |
| bot congela durante resposta | chamada síncrona dentro de `async def` |
| `400 Must be 2000 or fewer` | mensagem longa sem dividir |

Para publicar em VM com Docker, veja a skill `docker-vm-deploy`.
