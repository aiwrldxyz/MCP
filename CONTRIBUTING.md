# Contributing

Thanks for helping. Issues and pull requests are welcome at [github.com/aiwrldxyz/MCP](https://github.com/aiwrldxyz/MCP).

## Setup

Node 20 or newer. See [docs/development.md](docs/development.md) for how the server is wired to the AIWRLD SDK (`@aiwrld/data`, `@aiwrld/launch`) during local development.

```bash
npm install
npm run typecheck
npm test
npm run build
```

| Script | What it runs |
| --- | --- |
| `npm test` | Every test, in memory: MCP sessions over an in-memory transport, a fake API, a fake WebSocket. No network and no real keys |
| `npm run typecheck` | `tsc` over `src` and `test` |
| `npm run build` | Compiles to `dist/` |
| `npm run inspect` | Opens the built server in the MCP Inspector |

## Layout

| Path | What's there |
| --- | --- |
| `src/cli.ts` | Flags, environment, signing set-up, transports, shutdown |
| `src/server.ts` | One MCP session: tools, resources, prompts, logging |
| `src/context.ts` | What sessions share: clients, cache, prepared actions, the signer |
| `src/sdk.ts` | The one place the server imports the AIWRLD SDK |
| `src/tools/` | One file per area. Every tool goes through `defineTool` in `define.ts` |
| `src/actions/` | Building transactions (`solana.ts`, `evm.ts`), prepared actions, the spend ledger and the signer |
| `src/resources.ts`, `src/subscriptions.ts` | Resources and live updates |
| `src/prompts.ts` | Prompts |
| `src/docs/pages.ts` | The bundled docs summaries |
| `src/config.ts`, `src/keystore.ts` | The shared config directory |
| `src/http.ts` | Streamable HTTP, auth and origin checks |
| `clients/` | Setup for each supported agent app |

## Guidelines

- **Never write to stdout** outside `--help` and `--version`: on stdio it carries the protocol. Log through `ctx.logger`. A test checks this.
- **Prepare, don't spend.** A new action tool returns transactions for the user's wallet and says so. Anything that signs goes through `LocalSigner`, its caps and its confirmation, and stays Solana-only while the caps are in SOL.
- **Check what you're handed.** A transaction from the API is decoded and its fee payer checked before it's returned or signed.
- **Every tool has an output schema** and returns structured content that matches it. Missing numbers are `null`, never a made-up `0`. Pick the right annotations preset (`READ`, `PURE`, `PREPARE`, `SIGN`).
- **Use only public routes** of the API, through the SDK.
- **No hard-coded contract addresses.** Contracts are read from the SDK and the chain.
- **Make no promises.** Descriptions, prompts and docs must never suggest returns or price outcomes, and perps stay read-only.
- **Test with the fake API** in `test/helpers.ts` (`harness`, `fakeApi`, `call`, `callError`), asserting on the exact requests sent. Generate keys at run time in a temporary directory; never commit one.
- **Client setups move together.** If you change an environment variable or flag, update every folder in `clients/` and the README table.

## Pull requests

1. Branch from `main`.
2. Add or update tests and docs alongside the code.
3. Run `npm run typecheck && npm test && npm run build`.
4. Describe the change in `CHANGELOG.md`.

## Security

Please don't open a public issue for a vulnerability. See [SECURITY.md](SECURITY.md).
