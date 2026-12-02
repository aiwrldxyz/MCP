# Cursor

Cursor reads MCP servers from `mcp.json`:

| Scope | Where the file is |
| --- | --- |
| This project | `.cursor/mcp.json` at the project root |
| Every project | `~/.cursor/mcp.json` |

You can also open it from **Cursor Settings → MCP → Add new MCP server**.

## Set it up

Copy [`.cursor/mcp.json`](.cursor/mcp.json) into your project (or merge its `aiwrld` entry into the file you have):

```json
{
  "mcpServers": {
    "aiwrld": {
      "command": "npx",
      "args": ["-y", "@aiwrld/mcp"],
      "env": {
        "AIWRLD_API_URL": "https://aiwrld.xyz/api",
        "AIWRLD_READ_ONLY": "1"
      }
    }
  }
}
```

In **Cursor Settings → MCP**, check that `aiwrld` is enabled and shows its tools. The agent uses them in chat; Cursor asks before running a tool unless you've allowed it.

## HTTP

Start the server yourself:

```bash
export AIWRLD_MCP_TOKEN=$(openssl rand -hex 24)
npx -y @aiwrld/mcp --http          # http://127.0.0.1:8765/mcp
```

then use [`http/.cursor/mcp.json`](http/.cursor/mcp.json), which connects by `url` and reads the token from your environment with `${env:AIWRLD_MCP_TOKEN}`:

```json
{
  "mcpServers": {
    "aiwrld": {
      "url": "http://127.0.0.1:8765/mcp",
      "headers": { "Authorization": "Bearer ${env:AIWRLD_MCP_TOKEN}" }
    }
  }
}
```

On loopback the token is optional; drop `headers` if you started the server without one.

## Signing (opt-in)

The setup above is read-only: tools prepare transactions for your own wallet and never sign. To sign Solana actions with your local keystore wallet, start the server in a terminal so it can ask for the passphrase, and connect over HTTP:

```bash
npx -y @aiwrld/mcp --http --allow-signing --wallet main
```

Every `sign_and_send` stays inside your SOL caps and asks you to confirm. See [../../docs/safety.md](../../docs/safety.md).

## Try it

> Quote 0.25 SOL of this coin, then prepare the buy for my wallet.
