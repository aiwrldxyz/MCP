# Claude Code

Add the AIWRLD MCP server to Claude Code with one command, or commit a `.mcp.json` so everyone on a project gets it.

## Option 1: the CLI

```bash
claude mcp add aiwrld \
  -e AIWRLD_API_URL=https://aiwrld.xyz/api \
  -e AIWRLD_READ_ONLY=1 \
  -- npx -y @aiwrld/mcp
```

That adds it for you in the current project (`--scope local`, the default). Use `--scope user` to have it in every project, or `--scope project` to write it into `.mcp.json` at the project root.

Check it:

```bash
claude mcp list
claude mcp get aiwrld
```

Inside a session, `/mcp` shows the server, its status and its tools.

## Option 2: `.mcp.json`

Copy [`.mcp.json`](.mcp.json) to your project root (or merge its `aiwrld` entry into the one you have):

```json
{
  "mcpServers": {
    "aiwrld": {
      "type": "stdio",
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

Claude Code asks you to approve project servers from `.mcp.json` the first time it sees them.

## Option 3: HTTP

Run the server yourself, then connect to it by URL. This is also the safest way to sign (see below).

```bash
# terminal 1
export AIWRLD_MCP_TOKEN=$(openssl rand -hex 24)
npx -y @aiwrld/mcp --http          # http://127.0.0.1:8765/mcp

# terminal 2, with the same AIWRLD_MCP_TOKEN exported
claude mcp add --transport http aiwrld http://127.0.0.1:8765/mcp \
  --header "Authorization: Bearer $AIWRLD_MCP_TOKEN"
```

Or use [`http/.mcp.json`](http/.mcp.json), which reads the token from your environment through `${AIWRLD_MCP_TOKEN}`. On loopback the token is optional; drop the `headers` block if you started the server without one.

## Signing (opt-in)

The setup above is read-only: tools prepare transactions for your own wallet and never sign. To let the server sign Solana actions with your local keystore wallet, inside your SOL caps and with a confirmation for each action, start it yourself in a terminal so it can ask for the passphrase:

```bash
npx -y @aiwrld/mcp --http --allow-signing --wallet main
```

and connect with Option 3. To sign over stdio instead, replace `AIWRLD_READ_ONLY` with `"AIWRLD_ALLOW_SIGNING": "1"` and pass the passphrase as `"AIWRLD_KEYSTORE_PASSPHRASE": "${AIWRLD_KEYSTORE_PASSPHRASE}"`, which `.mcp.json` expands from your shell environment rather than storing it. See [../../docs/safety.md](../../docs/safety.md).

## Try it

> What's trending on AIWRLD right now?

> Give me a full report on EWmfdf4YPREJufPnxydUeYQMLiHW7NwX3EFd2xE5nSrP.
