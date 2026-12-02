# Windsurf

Windsurf's Cascade reads MCP servers from `~/.codeium/windsurf/mcp_config.json` (`%USERPROFILE%\.codeium\windsurf\mcp_config.json` on Windows). Open it from **Windsurf Settings → Cascade → MCP Servers → Manage MCPs → View raw config**.

## Set it up

Merge [`mcp_config.json`](mcp_config.json) into yours:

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

Save, then press **Refresh** in the MCP panel. `aiwrld` and its tools appear there, and Cascade can use them in chat. Cascade has a limit on how many MCP tools can be on at once across all servers; turn off the ones you don't need in the panel if you hit it.

## HTTP

Start the server yourself:

```bash
export AIWRLD_MCP_TOKEN=$(openssl rand -hex 24)
npx -y @aiwrld/mcp --http          # http://127.0.0.1:8765/mcp
```

then use [`http/mcp_config.json`](http/mcp_config.json), which connects by `serverUrl` and reads the token from your environment with `${env:AIWRLD_MCP_TOKEN}`:

```json
{
  "mcpServers": {
    "aiwrld": {
      "serverUrl": "http://127.0.0.1:8765/mcp",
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

Every `sign_and_send` stays inside your SOL caps and needs your approval. See [../../docs/safety.md](../../docs/safety.md).

## Try it

> Help me plan a launch for a coin called Night Owl, $OWL, on Base.
