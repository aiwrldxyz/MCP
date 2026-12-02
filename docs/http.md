# Streamable HTTP

`aiwrld-mcp --http` serves MCP over Streamable HTTP at `/mcp`, for apps that connect to a URL instead of launching the server, and for running the server once for several apps.

```bash
npx -y @aiwrld/mcp --http                     # http://127.0.0.1:8765/mcp
npx -y @aiwrld/mcp --http --port 9000
AIWRLD_MCP_TOKEN=$(openssl rand -hex 24) npx -y @aiwrld/mcp --http --host 0.0.0.0
```

- **Loopback by default.** Binding anywhere else needs a bearer token (`--auth-token` or `AIWRLD_MCP_TOKEN`) of at least 16 characters, compared in constant time. Clients send `Authorization: Bearer <token>`.
- **Origins.** Requests from browser origins other than loopback are refused unless allowed with `--allow-origin`.
- **Host header.** While bound to loopback, foreign `Host` headers are refused (DNS rebinding). Beyond loopback, `--allowed-host` limits which are accepted.
- **Sessions.** One MCP session per client (`mcp-session-id`), up to 64 at once, closed after 30 idle minutes. A session with a stream open isn't idle. A session's log notifications carry only its own calls.
- **Health.** `GET /healthz` answers `{ "status": "ok", "name": "aiwrld", "version": "…" }`.
- **Signing** works only while bound to loopback. In HTTP mode the passphrase prompt reads from the terminal you started the server in.

## Connecting an app

Every folder in [../clients](../clients) has an `http/` config pointing at `http://127.0.0.1:8765/mcp`. Start the server first, in its own terminal.

From code:

```ts
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const client = new Client({ name: "my-agent", version: "1.0.0" });
await client.connect(
  new StreamableHTTPClientTransport(new URL("http://127.0.0.1:8765/mcp"), {
    requestInit: { headers: { Authorization: `Bearer ${process.env.AIWRLD_MCP_TOKEN}` } },
  }),
);
const report = await client.callTool({ name: "get_coin_report", arguments: { address: "EWmfdf4YPREJufPnxydUeYQMLiHW7NwX3EFd2xE5nSrP" } });
```
