# Library use

`@aiwrld/mcp` exports the server's parts, so you can run it inside your own process or over any MCP transport.

```ts
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { AiwrldContext, createAiwrldServer, loadConfig } from "@aiwrld/mcp";

const { config, dir } = await loadConfig();
const ctx = new AiwrldContext({ config, configDir: dir });
const { server, dispose } = createAiwrldServer(ctx);
await server.connect(new StdioServerTransport());
```

| Export | What it is |
| --- | --- |
| `AiwrldContext` | What sessions share: the API client and cache, perps, the live stream, EVM clients, prepared actions, the signer |
| `createAiwrldServer(ctx)` | One MCP session with every tool, resource and prompt. `dispose()` stops its subscriptions |
| `startHttpServer(ctx, opts)` | The Streamable HTTP transport, as `--http` runs it |
| `loadConfig`, `resolveConfig`, `configDir` | The shared config directory and `config.json` |
| `readKeystore`, `pickWallet`, `unlockSolanaWallet` | The keystore, read-only |
| `LocalSigner`, `SpendLedger` | Opt-in signing and its daily cap |
| `READ_TOOLS`, `toolsFor(ctx)`, `INSTRUCTIONS` | The tool list and the server's instructions |
| `DOC_PAGES`, `docPage` | The bundled docs |
| `describeError`, `toolError`, `toMcpError` | Error mapping |
| `SERVER_NAME`, `VERSION` | `aiwrld` and the package version |

One context can serve any number of sessions (the HTTP transport does). Call `ctx.close()` when you're done.

The server is built on the AIWRLD SDK: `@aiwrld/data` (API reads, HTTP core, errors, live stream, perps, utilities) and `@aiwrld/launch` (Solana and EVM launches and trades, maths, keystore). Use them directly when you don't need MCP.
