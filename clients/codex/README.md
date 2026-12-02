# Codex

Codex (the CLI and the IDE extension) reads MCP servers from `~/.codex/config.toml`, one `[mcp_servers.<name>]` table each.

## Option 1: the CLI

```bash
codex mcp add aiwrld \
  --env AIWRLD_API_URL=https://aiwrld.xyz/api \
  --env AIWRLD_READ_ONLY=1 \
  -- npx -y @aiwrld/mcp
```

`codex mcp list` shows it; in a session, `/mcp` lists its tools.

## Option 2: config.toml

Merge [`config.toml`](config.toml) into `~/.codex/config.toml`:

```toml
[mcp_servers.aiwrld]
command = "npx"
args = ["-y", "@aiwrld/mcp"]
startup_timeout_sec = 30
tool_timeout_sec = 60

[mcp_servers.aiwrld.env]
AIWRLD_API_URL = "https://aiwrld.xyz/api"
AIWRLD_READ_ONLY = "1"
```

`startup_timeout_sec` gives the first `npx` run time to download the package.

## Option 3: HTTP

Codex connects to Streamable HTTP servers by `url`. Start the server yourself:

```bash
export AIWRLD_MCP_TOKEN=$(openssl rand -hex 24)
npx -y @aiwrld/mcp --http          # http://127.0.0.1:8765/mcp
```

then use [`http/config.toml`](http/config.toml):

```toml
[mcp_servers.aiwrld]
url = "http://127.0.0.1:8765/mcp"
bearer_token_env_var = "AIWRLD_MCP_TOKEN"
tool_timeout_sec = 60
```

`bearer_token_env_var` names the environment variable Codex reads the token from, so the token never sits in the file. Run Codex with `AIWRLD_MCP_TOKEN` exported. On loopback the token is optional; drop that line if you started the server without one. Older Codex releases need `experimental_use_rmcp_client = true` at the top level of `config.toml` for HTTP servers.

## Signing (opt-in)

The setup above is read-only: tools prepare transactions for your own wallet and never sign. To sign Solana actions with your local keystore wallet, start the server in a terminal so it can ask for the passphrase, and connect with Option 3:

```bash
npx -y @aiwrld/mcp --http --allow-signing --wallet main
```

Codex can't show an MCP confirmation form, so the server relies on Codex's own approval prompt for `sign_and_send` (marked destructive). To refuse signing in any app that can't show the form, add `--require-elicitation`. See [../../docs/safety.md](../../docs/safety.md).

## Try it

> What would a buy pay 4 seconds after a 1.25% EVM launch?
