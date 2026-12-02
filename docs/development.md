# Development

## How the server uses the AIWRLD SDK

The server imports the SDK in one file, [`src/sdk.ts`](../src/sdk.ts), which re-exports the parts it uses:

| Package | Subpaths used | For |
| --- | --- | --- |
| `@aiwrld/data` | `api`, `live`, `perps`, `utils` | API reads, the HTTP core and errors, the live stream, perps markets, the chain registry, formatting and links |
| `@aiwrld/launch` | `solana`, `evm`, `math`, `keystore` | Building Solana and EVM trades and launches, fee and curve maths, the encrypted keystore and config directory |

EVM contract addresses are never hard-coded here: `@aiwrld/launch` resolves them at runtime from the API the server is pointed at.

## Local development against an SDK checkout

In this repository `package.json` points at a sibling SDK checkout:

```json
"@aiwrld/data": "file:../SDK/data",
"@aiwrld/launch": "file:../SDK/launch"
```

and `.npmrc` sets `install-links=true`, so npm **copies** the SDK packages into `node_modules` instead of symlinking them. That keeps one copy of `@solana/web3.js` and `viem` shared by the SDK and the server (a symlink would load the SDK's own copies, and `PublicKey` checks across the two would fail).

```bash
git clone https://github.com/aiwrldxyz/SDK ../SDK
(cd ../SDK && npm install && npm run build)

npm install          # copies ../SDK/data and ../SDK/launch in
npm run typecheck
npm test
npm run build
```

After changing the SDK, rebuild it and run `npm install` here again to copy the new build in.

## Releasing

npm can't publish a package whose dependencies are `file:` paths. Before `npm publish`, once `@aiwrld/data` and `@aiwrld/launch` are on npm:

1. Set both dependencies to `"^0.1.0"` in `package.json`.
2. Run `npm install` (it now resolves them from the registry) and commit the lockfile.
3. Run `npm run typecheck && npm test && npm run build`, then publish.
4. Bump `version` in `package.json`, `server.json` (both places) and `src/version.ts` together; a test checks they agree.

## Tests

`npm test` runs every test in memory: MCP sessions over an in-memory transport, a fake API that records each request, and a fake WebSocket. No network and no real keys; signing tests generate a keystore in a temporary directory.
