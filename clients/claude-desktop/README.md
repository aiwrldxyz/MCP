# Claude Desktop

Claude Desktop starts local MCP servers from `claude_desktop_config.json`.

| OS | Where the file is |
| --- | --- |
| macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Windows | `%APPDATA%\Claude\claude_desktop_config.json` |

The quickest way there: **Settings → Developer → Edit Config**.

## Set it up

Merge [`claude_desktop_config.json`](claude_desktop_config.json) into yours (keep any servers you already have under `mcpServers`):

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

Quit Claude Desktop completely and open it again. The server's tools show under the tools menu in the chat box. Node 20 or newer must be on your `PATH`; if `npx` isn't found, use its full path as `command` (`which npx` prints it).

Logs, if it doesn't start: `~/Library/Logs/Claude/mcp-server-aiwrld.log` on macOS, `%APPDATA%\Claude\logs\mcp-server-aiwrld.log` on Windows.

## HTTP

Claude Desktop launches servers over stdio from this file. To use a server you run yourself over HTTP, bridge it with `mcp-remote`:

```bash
export AIWRLD_MCP_TOKEN=$(openssl rand -hex 24)
npx -y @aiwrld/mcp --http          # http://127.0.0.1:8765/mcp
```

then use [`http/claude_desktop_config.json`](http/claude_desktop_config.json), putting `Bearer <the same token>` in its `env`. `mcp-remote` fills `${AIWRLD_AUTH_HEADER}` in from there (keeping the space out of `args`, which some systems split on). On loopback the token is optional: without one, remove the `--header` pair and the `env` block. (Custom connectors in Settings → Connectors need a public HTTPS URL, which a local server doesn't have.)

## Signing (opt-in)

The setup above is read-only: tools prepare transactions for your own wallet and never sign. Claude Desktop has no terminal for the server to ask for a passphrase, so the safest way to sign is the HTTP setup, with the server started in your terminal:

```bash
npx -y @aiwrld/mcp --http --allow-signing --wallet main
```

It asks for the keystore passphrase there, keeps it out of any file, and every `sign_and_send` asks you to confirm in the chat. See [../../docs/safety.md](../../docs/safety.md).

## Try it

> What do I hold right now, on Solana and in my EVM wallet?

> How much $AIWRLD has been burned, and when's the next buy-back?
