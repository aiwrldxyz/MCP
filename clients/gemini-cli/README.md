# Gemini CLI

Gemini CLI reads MCP servers from the `mcpServers` object in `settings.json`:

| Scope | Where the file is |
| --- | --- |
| You, everywhere | `~/.gemini/settings.json` |
| This project | `.gemini/settings.json` at the project root |

## Option 1: the CLI

```bash
gemini mcp add --scope user \
  -e AIWRLD_API_URL=https://aiwrld.xyz/api \
  -e AIWRLD_READ_ONLY=1 \
  aiwrld npx @aiwrld/mcp
```

(`npx` doesn't prompt to install when it isn't run from a terminal, so `-y` isn't needed here; the settings file below passes it anyway.) `gemini mcp list` shows it; in a session, `/mcp` lists its tools and prompts.

## Option 2: settings.json

Merge [`settings.json`](settings.json) into `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "aiwrld": {
      "command": "npx",
      "args": ["-y", "@aiwrld/mcp"],
      "env": {
        "AIWRLD_API_URL": "https://aiwrld.xyz/api",
        "AIWRLD_READ_ONLY": "1"
      },
      "timeout": 60000,
      "trust": false
    }
  }
}
```

`trust: false` keeps Gemini CLI asking before each tool call. Leave it that way.

## Option 3: HTTP

Gemini CLI connects to Streamable HTTP servers by `httpUrl`. Start the server yourself:

```bash
export AIWRLD_MCP_TOKEN=$(openssl rand -hex 24)
npx -y @aiwrld/mcp --http          # http://127.0.0.1:8765/mcp
```

then use [`http/settings.json`](http/settings.json):

```json
{
  "mcpServers": {
    "aiwrld": {
      "httpUrl": "http://127.0.0.1:8765/mcp",
      "headers": { "Authorization": "Bearer $AIWRLD_MCP_TOKEN" },
      "timeout": 60000,
      "trust": false
    }
  }
}
```

Gemini CLI expands `$AIWRLD_MCP_TOKEN` from your environment, so run it with the token exported. On loopback the token is optional; drop `headers` if you started the server without one.

## Signing (opt-in)

The setup above is read-only: tools prepare transactions for your own wallet and never sign. To sign Solana actions with your local keystore wallet, start the server in a terminal so it can ask for the passphrase, and connect with Option 3:

```bash
npx -y @aiwrld/mcp --http --allow-signing --wallet main
```

Every `sign_and_send` stays inside your SOL caps, and with `trust: false` Gemini CLI asks before running it. See [../../docs/safety.md](../../docs/safety.md).

## Try it

> Use the trending_now prompt for Solana.
